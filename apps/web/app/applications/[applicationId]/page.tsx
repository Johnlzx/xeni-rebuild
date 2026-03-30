import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "../../../components/app-shell";
import { ApplicationWorkspace } from "../../../components/application-workspace";
import {
  applicationWorkspaceById,
  getApplicationById,
  getMatterById,
  getOrganisationsForApplication,
  getPeopleForApplication,
} from "../../../lib/demo-data";

export default async function ApplicationWorkspacePage({
  params,
}: {
  params: Promise<{ applicationId: string }>;
}) {
  const { applicationId } = await params;
  const application = getApplicationById(applicationId);
  const workspace = applicationWorkspaceById[applicationId];

  if (!application || !workspace) {
    notFound();
  }

  const matter = getMatterById(application.matterId);
  const people = getPeopleForApplication(application.id);
  const organisations = getOrganisationsForApplication(application.id);

  return (
    <AppShell
      eyebrow="Application Workspace"
      title={application.title}
      actions={<Link className="button-link" href="/applications">Back to list</Link>}
    >
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">{application.reference}</span>
          <h2>{application.routeLabel}</h2>
          <p>
            This page is the demo handoff from application list to working surface. The legal team should be
            able to assess readiness, blockers, decision pressure, and linked entities before diving into the
            detailed workspace.
          </p>
        </div>
        <div className="hero-metrics">
          <div className="metric">
            <span className="metric-label">Matter</span>
            <strong className="metric-value">{matter?.reference ?? "Unlinked"}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Verified facts</span>
            <strong className="metric-value">{workspace.readiness.verified}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Blockers</span>
            <strong className="metric-value">{workspace.readiness.blockers.length}</strong>
          </div>
        </div>
      </section>

      <section className="card-grid">
        <section className="card">
          <h2>Readiness summary</h2>
          <div className="pill-row">
            <span className="pill verified">{workspace.readiness.verified} verified</span>
            <span className="pill active">{workspace.readiness.provisional} provisional</span>
            <span className="pill critical">{workspace.readiness.missing} missing</span>
          </div>
        </section>

        <section className="card">
          <h2>Linked entities</h2>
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

        <section className="card">
          <h2>Top blockers</h2>
          <div className="stack-list">
            {workspace.readiness.blockers.map((blocker) => (
              <div className="stack-item" key={blocker}>
                <h3>{blocker}</h3>
              </div>
            ))}
          </div>
        </section>
      </section>

      <ApplicationWorkspace
        application={application}
        matterReference={matter?.reference}
        matterTitle={matter?.title}
        relatedPeople={people}
        relatedOrganisations={organisations}
        workspace={workspace}
      />
    </AppShell>
  );
}
