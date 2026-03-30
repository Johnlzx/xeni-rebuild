import { AppShell } from "../../components/app-shell";
import { enquiries } from "../../lib/demo-data";

export default function InboxPage() {
  const escalated = enquiries.filter((item) => item.status === "escalated").length;
  const clarify = enquiries.filter((item) => item.status === "awaiting_clarification").length;
  const rejected = enquiries.filter((item) => item.status === "rejected").length;

  return (
    <AppShell
      eyebrow="Intake Inbox"
      title="Enquiries requiring triage"
      actions={<span className="pill active">Demo data only</span>}
    >
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Pre-engagement lifecycle</span>
          <h2>New system starts with Enquiry, not Case.</h2>
          <p>
            This demo inbox shows the first product boundary shift: incoming requests are screened,
            clarified, rejected, or escalated into draft matters.
          </p>
        </div>
        <div className="hero-metrics">
          <div className="metric">
            <span className="metric-label">Escalated</span>
            <strong className="metric-value">{escalated}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Need clarification</span>
            <strong className="metric-value">{clarify}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Rejected</span>
            <strong className="metric-value">{rejected}</strong>
          </div>
        </div>
      </section>

      <section className="card">
        <h2>Screening queue</h2>
        <div className="list">
          {enquiries.map((enquiry) => (
            <div className="list-item" key={enquiry.id}>
              <div>
                <p className="list-title">{enquiry.reference}</p>
                <p className="list-subtitle">{enquiry.summary}</p>
              </div>
              <div className="pill-row">
                <span className="pill">{enquiry.sourceChannel}</span>
                <span className="pill active">{enquiry.status}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
