import React from "react";
import ReactDOM from "react-dom/client";

async function bootstrap() {
  const root = document.getElementById("root");
  if (!root) throw new Error("Missing #root");

  const isDemain = window.location.pathname.replace(/\/$/, "") === "/projects/demain";

  if (isDemain) {
    const [{ default: App }] = await Promise.all([
      import("../projects/demain/src/App"),
      import("../projects/demain/src/styles.css"),
    ]);
    ReactDOM.createRoot(root).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    );
    return;
  }

  const [{ default: App }] = await Promise.all([
    import("./App"),
    import("./styles.css"),
  ]);
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}

void bootstrap().catch((error: unknown) => {
  console.error("Application bootstrap failed", error);
  const root = document.getElementById("root");
  if (root) root.textContent = "Le site n'a pas pu démarrer. Recharge la page.";
});