export function healthPayload(version = "0.1.0") {
  return {
    status: "ok",
    app: "Nuit de l'Info 2026",
    version,
  };
}
