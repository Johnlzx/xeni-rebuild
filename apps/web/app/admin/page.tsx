import { AppShell } from "../../components/app-shell";
import { applications, matters } from "../../lib/demo-data";

export default function AdminPage() {
  return (
    <AppShell eyebrow="Admin Surface" title="Admin stays thin but still explains the rebuild model">
      <section className="hero">
        <div className="hero-copy">
          <p>
            The admin surface is intentionally not a first-wave demo priority, but it still anchors core rebuild
            concepts such as route catalogs, checklist templates, and risk rules.
          </p>
          <div className="hero-metrics">
            <div className="metric">
              <span className="metric-label">Matter templates</span>
              <strong className="metric-value">{matters.length}</strong>
            </div>
            <div className="metric">
              <span className="metric-label">Route demos</span>
              <strong className="metric-value">{applications.length}</strong>
            </div>
            <div className="metric">
              <span className="metric-label">Priority</span>
              <strong className="metric-value">Deferred</strong>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>Reserved admin responsibilities</h2>
          <div className="stack-list">
            <div className="stack-item">
              <h3>Route and checklist governance</h3>
              <p>Admin should define reusable route logic and filing gates without owning day-to-day legal work.</p>
            </div>
            <div className="stack-item">
              <h3>Risk and policy maintenance</h3>
              <p>Rule maintenance lives here so application workspaces can stay focused on decisions and evidence.</p>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
