// @vitest-environment node
import http from "node:http";
import { fileURLToPath } from "node:url";
import { describe, expect, it, vi } from "vitest";
import { createRequestHandler, createServer } from "../server.js";

describe("HTTP failure containment", () => {
  it.each([false, true])("contains unexpected handler errors when headersSent is %s", async headersSent => {
    const server = createServer();
    const response = {
      headersSent,
      writeHead: vi.fn(),
      end: vi.fn(),
      destroy: vi.fn(),
    };

    // An unexpected request-handler exception must not escape the server.
    // The malformed request object deliberately fails before a route is served.
    server.emit("request", { method: "GET", url: "/", headers: null }, response);
    if (headersSent) {
      await vi.waitFor(() => expect(response.destroy).toHaveBeenCalledOnce());
      expect(response.writeHead).not.toHaveBeenCalled();
      expect(response.end).not.toHaveBeenCalled();
    } else {
      await vi.waitFor(() => expect(response.end).toHaveBeenCalledWith("Internal server error\n"));
      expect(response.writeHead).toHaveBeenCalledWith(500, expect.objectContaining({
        "content-type": "text/plain; charset=utf-8",
        "x-content-type-options": "nosniff",
        "cache-control": "no-store",
      }));
      expect(response.destroy).not.toHaveBeenCalled();
    }
  });

  it.each([undefined, "http://example.test/"])("rejects a missing or non-origin request target: %s", async url => {
    const response = { writeHead: vi.fn(), end: vi.fn() };
    await createRequestHandler()({ method: "GET", url, headers: {} }, response);
    expect(response.writeHead).toHaveBeenCalledWith(400, expect.objectContaining({
      "cache-control": "no-store",
    }));
    expect(response.end).toHaveBeenCalledWith("Bad request\n");
  });
});

describe("server executable lifecycle", () => {
  it("listens on the configured port and gracefully closes before exiting on either signal", async () => {
    const originalArgv = process.argv;
    const originalOn = process.on.bind(process);
    const handlers = new Map();
    const pendingCloses = [];
    const instance = {
      listen: vi.fn((_port, _host, callback) => callback()),
      close: vi.fn(callback => { pendingCloses.push(callback); }),
    };
    const create = vi.spyOn(http, "createServer").mockReturnValue(instance);
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const exit = vi.spyOn(process, "exit").mockImplementation(() => {});
    vi.spyOn(process, "on").mockImplementation((event, listener) => {
      if (event === "SIGINT" || event === "SIGTERM") {
        handlers.set(event, listener);
        return process;
      }
      return originalOn(event, listener);
    });

    try {
      process.argv = [originalArgv[0], fileURLToPath(new URL("../server.js", import.meta.url))];
      vi.stubEnv("PORT", "43210");
      vi.resetModules();
      await import("../server.js");
      expect(create).toHaveBeenCalledOnce();
      expect(instance.listen).toHaveBeenCalledWith(43210, "0.0.0.0", expect.any(Function));
      expect(log).toHaveBeenCalledWith("Toyota TPS listening on port 43210");
      expect([...handlers.keys()].sort()).toEqual(["SIGINT", "SIGTERM"]);

      for (const signal of ["SIGTERM", "SIGINT"]) {
        exit.mockClear();
        handlers.get(signal)();
        expect(pendingCloses).toHaveLength(1);
        expect(exit).not.toHaveBeenCalled();
        pendingCloses.shift()();
        expect(exit).toHaveBeenCalledExactlyOnceWith(0);
      }
      expect(instance.close).toHaveBeenCalledTimes(2);
    } finally {
      process.argv = originalArgv;
      vi.unstubAllEnvs();
      vi.restoreAllMocks();
      vi.resetModules();
    }
  });
});
