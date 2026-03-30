import { AppShell } from "../../components/app-shell";
import { applications } from "../../lib/demo-data";

export default function OpsPage() {
  const activeWorkspaces = applications.filter((application) => application.status === "draft").length;

  return (
    <AppShell eyebrow="Satellite Surface" title="Ops stays visible but off the critical legal path">
      <section className="hero">
        <div className="hero-copy">
          <p>
            Ops remains part of the information architecture because QA, document handling, and service reliability
            still matter. The difference is that it no longer defines the main lawyer workspace.
          </p>
          <div className="hero-metrics">
            <div className="metric">
              <span className="metric-label">Draft-only apps</span>
              <strong className="metric-value">{activeWorkspaces}</strong>
            </div>
            <div className="metric">
              <span className="metric-label">Priority</span>
              <strong className="metric-value">Secondary</strong>
            </div>
            <div className="metric">
              <span className="metric-label">Mode</span>
              <strong className="metric-value">QA / Ops</strong>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>What this demo reserves for Ops</h2>
          <div className="stack-list">
            <div className="stack-item">
              <h3>Evidence quality checks</h3>
              <p>Cross-file validation, queue health, and operational follow-through stay visible here.</p>
            </div>
            <div className="stack-item">
              <h3>Not the main legal cockpit</h3>
              <p>The rebuild keeps legal reasoning in application workspaces instead of burying it in ops tooling.</p>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
