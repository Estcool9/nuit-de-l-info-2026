export function healthPayload(version = "0.1.0", ready = true) {
  return {
    status: ready ? "ok" : "unavailable",
    app: "Nuit de l'Info 2026",
    version,
  };
}
