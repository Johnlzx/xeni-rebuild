import Link from "next/link";
import { AppShell } from "../../components/app-shell";
import {
  applicationWorkspaceById,
  applications,
  getMatterById,
  getOrganisationsForApplication,
  getPeopleForApplication,
} from "../../lib/demo-data";

export default function ApplicationsPage() {
  return (
    <AppShell
      eyebrow="Application Layer"
      title="Applications become the main legal workspace"
      actions={<span className="pill active">Workspace demo enabled</span>}
    >
      <section className="hero">
        <div className="hero-copy">
          <p>
            The list below is the handoff point into the demo workspace. Each application now carries its own
            evidence review, fact verification, filing gate, risk handling, form mapping, and linked entities.
          </p>
          <div className="hero-metrics">
            <div className="metric">
              <span className="metric-label">Applications</span>
              <strong className="metric-value">{applications.length}</strong>
            </div>
            <div className="metric">
              <span className="metric-label">Routes</span>
              <strong className="metric-value">3</strong>
            </div>
            <div className="metric">
              <span className="metric-label">Live demo</span>
              <strong className="metric-value">1</strong>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>Demo state</h2>
          <div className="stack-list">
            <div className="stack-item">
              <h3>Primary walkthrough</h3>
              <p>Zhang Wei Skilled Worker extension is the most complete application workspace.</p>
            </div>
            <div className="stack-item">
              <h3>Why this page matters</h3>
              <p>It shows the rebuild should enter from applications, while still preserving matter and entity context.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="card">
        <h2>Application list</h2>
        <div className="list">
          {applications.map((application) => {
            const matter = getMatterById(application.matterId);
            const workspace = applicationWorkspaceById[application.id];
            const people = getPeopleForApplication(application.id);
            const organisations = getOrganisationsForApplication(application.id);

            return (
              <Link className="list-item" href={"/applications/" + application.id} key={application.id}>
                <div>
                  <p className="list-title">{application.title}</p>
                  <p className="list-subtitle">
                    {application.reference} · {application.routeLabel} · {matter?.reference} · {matter?.title}
                  </p>
                  <p className="list-subtitle">
                    {people.map((person) => person.displayName).join(" · ") || "No linked people"}
                  </p>
                  <p className="list-subtitle">
                    {organisations.map((organisation) => organisation.legalName).join(" · ") || "No linked organisations"}
                  </p>
                </div>
                <div className="pill-row">
                  <span className="pill active">{application.status}</span>
                  {workspace ? <span className="pill verified">Workspace ready</span> : <span className="pill">Scaffold only</span>}
                  <span className="pill">Open workspace</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </AppShell>
  );
}
