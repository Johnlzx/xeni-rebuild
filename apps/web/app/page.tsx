import Link from "next/link";
import { AppShell } from "../components/app-shell";
import { applications, enquiries, matters } from "../lib/demo-data";

export default function HomePage() {
  return (
    <AppShell
      eyebrow="Demo Overview"
      title="Application-first legal workspace"
      actions={<Link className="button-link" href="/applications">Open workspace flow</Link>}
    >
      <section className="hero">
        <div className="hero-copy">
          <p>
            This demo reframes the product around Enquiry to Matter to Application, then opens work where
            legal teams actually make decisions: evidence, facts, filing gates, risks, and mapped form fields.
          </p>
          <div className="hero-metrics">
            <div className="metric">
              <span className="metric-label">Enquiries</span>
              <strong className="metric-value">{enquiries.length}</strong>
            </div>
            <div className="metric">
              <span className="metric-label">Matters</span>
              <strong className="metric-value">{matters.length}</strong>
            </div>
            <div className="metric">
              <span className="metric-label">Applications</span>
              <strong className="metric-value">{applications.length}</strong>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>Demo route</h2>
          <div className="stack-list">
            <div className="stack-item">
              <h3>1. Application list</h3>
              <p>Start from the application layer instead of a generic case shell.</p>
            </div>
            <div className="stack-item">
              <h3>2. Workspace review</h3>
              <p>Open a single application and move through evidence, facts, checklist, risks, and form mapping.</p>
            </div>
            <div className="stack-item">
              <h3>3. Filing readiness</h3>
              <p>Keep blockers visible until the submission path is credible.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="card-grid">
        <section className="card">
          <h2>What is already in place</h2>
          <div className="stack-list">
            <div className="stack-item">
              <h3>Three-column application workspace</h3>
              <p>Context on the left, active work surface in the center, inspector on the right.</p>
            </div>
            <div className="stack-item">
              <h3>Decision-oriented work surfaces</h3>
              <p>Facts, filing gate, risks, and form mapping now behave like a demo workbench instead of static lists.</p>
            </div>
          </div>
        </section>

        <section className="card">
          <h2>Current demo focus</h2>
          <div className="stack-list">
            <div className="stack-item">
              <h3>Legacy patterns reused selectively</h3>
              <p>File hub, verification workbench, and issue center inform interaction patterns, not the product model.</p>
            </div>
            <div className="stack-item">
              <h3>Frontend-only implementation</h3>
              <p>Everything here runs on typed mock data so the demo stays fast and easy to reshape during refactor planning.</p>
            </div>
          </div>
        </section>

        <section className="card">
          <h2>Recommended click path</h2>
          <div className="stack-list">
            <div className="stack-item">
              <h3>Fast walkthrough</h3>
              <p>Overview, then application list, then the primary app workspace.</p>
            </div>
            <div className="pill-row">
              <Link className="button-link" href="/applications">Open list</Link>
              <Link className="button-link" href="/applications/app-001">Open main demo</Link>
            </div>
          </div>
        </section>
      </section>
    </AppShell>
  );
}
