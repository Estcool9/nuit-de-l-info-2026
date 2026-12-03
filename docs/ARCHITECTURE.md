# Architecture

One independent Toyota TPS application: React and TypeScript in src/, pure quality-gate logic in src/lib/, Node HTTP server in server.js and server/, and tests in src/ and tests/.

The museum exhibit workshop demonstrates quality controls on sourced national-theme content. The simulation runs locally and is not an official Toyota or SonarCloud scoring implementation. The actual quality factory is GitHub Actions and SonarCloud.

The project registry and challenge catalogue expose only Toyota through existing HTTP endpoints. Keep public assets free of secrets. Use a single deployment and no additional services unless necessary.
