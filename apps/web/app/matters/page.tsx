import Link from "next/link";
import { AppShell } from "../../components/app-shell";
import {
  applications,
  getOrganisationsForMatter,
  getPeopleForMatter,
  matters,
} from "../../lib/demo-data";

export default function MattersPage() {
  return (
    <AppShell
      eyebrow="Engagement Layer"
      title="Matters track the legal engagement"
      actions={<Link className="button-link" href="/applications">Open applications</Link>}
    >
      <section className="hero">
        <div className="hero-copy">
          <p>
            Matters stay in the model as the engagement container, but the rebuild should no longer force legal
            users to do all meaningful work at this layer. Applications remain the primary workspace entry.
          </p>
          <div className="hero-metrics">
            <div className="metric">
              <span className="metric-label">Matters</span>
              <strong className="metric-value">{matters.length}</strong>
            </div>
            <div className="metric">
              <span className="metric-label">Applications</span>
              <strong className="metric-value">{applications.length}</strong>
            </div>
            <div className="metric">
              <span className="metric-label">Mode</span>
              <strong className="metric-value">Engagement</strong>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>Design intent</h2>
          <div className="stack-list">
            <div className="stack-item">
              <h3>Matter is the commercial wrapper</h3>
              <p>Billing, intake continuity, family grouping, and shared entities still live here.</p>
            </div>
            <div className="stack-item">
              <h3>Application is the legal workbench</h3>
              <p>Evidence review and filing readiness move down to the application layer.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="card-grid">
        {matters.map((matter) => {
          const linkedApplications = applications.filter(
            (application) => application.matterId === matter.id,
          );
          const people = getPeopleForMatter(matter.id);
          const organisations = getOrganisationsForMatter(matter.id);

          return (
            <section className="card" key={matter.id}>
              <span className="eyebrow">{matter.reference}</span>
              <h2>{matter.title}</h2>
              <p>{linkedApplications.length} linked applications in this demo matter workspace.</p>
              <div className="pill-row">
                <span className="pill active">{matter.status}</span>
                {linkedApplications.map((application) => (
                  <span className="pill" key={application.id}>
                    {application.reference}
                  </span>
                ))}
              </div>
              <div className="stack-list">
                <div className="stack-item">
                  <h3>People</h3>
                  <p>{people.map((person) => person.displayName).join(" · ") || "No linked people"}</p>
                </div>
                <div className="stack-item">
                  <h3>Organisations</h3>
                  <p>
                    {organisations.map((organisation) => organisation.legalName).join(" · ") || "No linked organisations"}
                  </p>
                </div>
              </div>
            </section>
          );
        })}
      </section>
    </AppShell>
  );
}
