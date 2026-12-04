import { Component, type ReactNode } from "react";

// A render error would otherwise leave visitors with a blank page.
export default class ErrorBoundary extends Component<
  Readonly<{ children: ReactNode }>,
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main role="alert">
        <h1>Le musée a rencontré un problème.</h1>
        <p>Rechargez la page pour reprendre la visite.</p>
        <a href="/">Recharger le musée</a>
      </main>
    );
  }
}
