"use client";

import { useState } from "react";
import type { Application, Organisation, Person } from "@xeni/domain";
import type {
  ApplicationWorkspaceDemo,
  WorkspaceChecklistItem,
  WorkspaceFact,
  WorkspaceFormField,
  WorkspaceRisk,
} from "../lib/demo-data";

const VIEWS = [
  "Readiness",
  "Evidence",
  "Facts",
  "Checklist",
  "Risks",
  "Form",
] as const;

type WorkspaceView = (typeof VIEWS)[number];

export function ApplicationWorkspace({
  application,
  matterReference,
  matterTitle,
  relatedPeople = [],
  relatedOrganisations = [],
  workspace,
}: {
  application: Application;
  matterReference?: string;
  matterTitle?: string;
  relatedPeople?: Person[];
  relatedOrganisations?: Organisation[];
  workspace: ApplicationWorkspaceDemo;
}) {
  const [activeView, setActiveView] = useState<WorkspaceView>("Readiness");
  const [selectedFactId, setSelectedFactId] = useState<string | null>(workspace.facts[0]?.id ?? null);
  const [selectedChecklistId, setSelectedChecklistId] = useState<string | null>(
    workspace.checklist[0]?.id ?? null,
  );
  const [selectedRiskId, setSelectedRiskId] = useState<string | null>(workspace.risks[0]?.id ?? null);
  const [selectedFormFieldId, setSelectedFormFieldId] = useState<string | null>(workspace.form[0]?.id ?? null);

  const selectedFact =
    workspace.facts.find((fact) => fact.id === selectedFactId) ?? workspace.facts[0] ?? null;
  const selectedChecklist =
    workspace.checklist.find((item) => item.id === selectedChecklistId) ?? workspace.checklist[0] ?? null;
  const selectedRisk =
    workspace.risks.find((risk) => risk.id === selectedRiskId) ?? workspace.risks[0] ?? null;
  const selectedFormField =
    workspace.form.find((field) => field.id === selectedFormFieldId) ?? workspace.form[0] ?? null;

  return (
    <>
      <section className="workspace-card">
        <div className="workspace-header">
          <div className="metric">
            <span className="metric-label">Route</span>
            <strong className="metric-value">{application.routeLabel}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Status</span>
            <strong className="metric-value">{application.status}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Verified facts</span>
            <strong className="metric-value">{workspace.readiness.verified}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Open blockers</span>
            <strong className="metric-value">{workspace.readiness.blockers.length}</strong>
          </div>
        </div>
        <div className="workspace-meta">
          <span>{application.reference}</span>
          <span>{matterReference}</span>
          <span>{matterTitle}</span>
        </div>
      </section>

      <div className="workspace-viewbar">
        {VIEWS.map((view) => (
          <button
            key={view}
            type="button"
            className={view === activeView ? "workspace-tab active" : "workspace-tab"}
            onClick={() => setActiveView(view)}
          >
            {view}
          </button>
        ))}
      </div>

      <section className="workspace-grid">
        <section className="workspace-column">
          <h2>Context and navigation</h2>
          <div className="stack-list">
            <div className="stack-item">
              <h3>Primary views</h3>
              <div className="pill-row">
                {VIEWS.map((view) => (
                  <span key={view} className={view === activeView ? "pill active" : "pill"}>
                    {view}
                  </span>
                ))}
              </div>
            </div>
            <div className="stack-item">
              <h3>Open blockers</h3>
              <p>{workspace.readiness.blockers.length} issues keeping filing gate closed.</p>
            </div>
            <div className="stack-item">
              <h3>People</h3>
              <p>{relatedPeople.map((person) => person.displayName).join(" · ") || "No linked people"}</p>
            </div>
            <div className="stack-item">
              <h3>Organisations</h3>
              <p>
                {relatedOrganisations.map((organisation) => organisation.legalName).join(" · ") || "No linked organisations"}
              </p>
            </div>
            {workspace.evidence.map((item) => (
              <div className="stack-item" key={item.id}>
                <h3>{item.title}</h3>
                <p>{item.owner}</p>
                <div className="pill-row">
                  <span className={item.state === "Classified" ? "pill verified" : "pill active"}>
                    {item.state}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-column workspace-main">
          <h2>{activeView}</h2>
          {activeView === "Readiness" ? <ReadinessView workspace={workspace} /> : null}
          {activeView === "Evidence" ? <EvidenceView workspace={workspace} /> : null}
          {activeView === "Facts" ? (
            <FactsView
              workspace={workspace}
              selectedFactId={selectedFact?.id ?? null}
              onSelectFact={setSelectedFactId}
            />
          ) : null}
          {activeView === "Checklist" ? (
            <ChecklistView
              workspace={workspace}
              selectedChecklistId={selectedChecklist?.id ?? null}
              onSelectChecklist={setSelectedChecklistId}
            />
          ) : null}
          {activeView === "Risks" ? (
            <RisksView
              workspace={workspace}
              selectedRiskId={selectedRisk?.id ?? null}
              onSelectRisk={setSelectedRiskId}
            />
          ) : null}
          {activeView === "Form" ? (
            <FormView
              workspace={workspace}
              selectedFormFieldId={selectedFormField?.id ?? null}
              onSelectFormField={setSelectedFormFieldId}
            />
          ) : null}
        </section>

        <aside className="inspector">
          <div>
            <span className="eyebrow">Inspector</span>
            <h2>{getInspectorTitle(activeView)}</h2>
          </div>
          {activeView === "Readiness" ? (
            <InspectorList
              items={workspace.readiness.blockers.map((blocker) => ({
                title: blocker,
                detail: "Default entry point emphasizes blockers instead of document lists.",
                tone: "critical" as const,
              }))}
            />
          ) : null}
          {activeView === "Evidence" ? (
            <InspectorList
              items={workspace.evidence.map((item) => ({
                title: item.title,
                detail: `${item.owner} · ${item.category} · ${item.preview}`,
                tone: item.state === "Classified" ? ("verified" as const) : ("active" as const),
              }))}
            />
          ) : null}
          {activeView === "Facts" ? <FactInspector fact={selectedFact} /> : null}
          {activeView === "Checklist" ? <ChecklistInspector item={selectedChecklist} /> : null}
          {activeView === "Risks" ? <RiskInspector risk={selectedRisk} /> : null}
          {activeView === "Form" ? <FormInspector field={selectedFormField} /> : null}
        </aside>
      </section>
    </>
  );
}

function ReadinessView({ workspace }: { workspace: ApplicationWorkspaceDemo }) {
  return (
    <div className="stack-list">
      <div className="stack-item">
        <h3>Readiness summary</h3>
        <div className="pill-row">
          <span className="pill verified">{workspace.readiness.verified} verified</span>
          <span className="pill active">{workspace.readiness.provisional} provisional</span>
          <span className="pill critical">{workspace.readiness.missing} missing</span>
        </div>
      </div>
      {workspace.readiness.blockers.map((blocker) => (
        <div className="stack-item" key={blocker}>
          <h3>{blocker}</h3>
          <p>Blocker shown at top-level because the workspace should open on decisions, not raw files.</p>
        </div>
      ))}
    </div>
  );
}

function EvidenceView({ workspace }: { workspace: ApplicationWorkspaceDemo }) {
  const categories = ["Unclassified", "Identity", "Relationship", "Financial"] as const;

  return (
    <div className="evidence-layout">
      <section className="evidence-sidebar">
        <h3>Evidence inbox</h3>
        <div className="stack-list">
          {categories.map((category) => {
            const count = workspace.evidence.filter((item) => item.category === category).length;
            return (
              <div className="stack-item" key={category}>
                <h3>{category}</h3>
                <p>{count} items in this group</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="evidence-board">
        <div className="stack-list">
          {workspace.evidence.map((item) => (
            <div className="stack-item evidence-item" key={item.id}>
              <div>
                <h3>{item.title}</h3>
                <p>
                  {item.owner} · {item.pages} pages
                </p>
              </div>
              <div className="pill-row">
                <span className="pill">{item.category}</span>
                <span className={item.state === "Classified" ? "pill verified" : "pill active"}>
                  {item.state}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function FactsView({
  workspace,
  selectedFactId,
  onSelectFact,
}: {
  workspace: ApplicationWorkspaceDemo;
  selectedFactId: string | null;
  onSelectFact: (factId: string) => void;
}) {
  return (
    <div className="facts-layout">
      <div className="facts-summary">
        <div className="stack-item">
          <h3>Verification queue</h3>
          <div className="pill-row">
            <span className="pill verified">
              {workspace.facts.filter((fact) => fact.status === "Verified").length} verified
            </span>
            <span className="pill active">
              {workspace.facts.filter((fact) => fact.status === "Needs Review").length} needs review
            </span>
            <span className="pill critical">
              {workspace.facts.filter((fact) => fact.status === "Disputed").length} disputed
            </span>
          </div>
        </div>
        <div className="stack-item">
          <h3>Workbench rule</h3>
          <p>Each fact is reviewed against provenance, extraction method, and downstream form impact.</p>
        </div>
      </div>

      <div className="facts-list">
        {workspace.facts.map((fact) => (
          <button
            key={fact.id}
            type="button"
            className={fact.id === selectedFactId ? "fact-card selected" : "fact-card"}
            onClick={() => onSelectFact(fact.id)}
          >
            <div className="fact-card-header">
              <div>
                <h3>{fact.label}</h3>
                <p>{fact.value}</p>
              </div>
              <div className="pill-row">
                <span className={getFactToneClassName(fact.status)}>{fact.status}</span>
                <span className={fact.quality === "Operationally Reliable" ? "pill verified" : "pill active"}>
                  {fact.quality}
                </span>
              </div>
            </div>
            <div className="fact-card-meta">
              <span>{fact.source}</span>
              <span>{fact.assertionMethod}</span>
              <span>{fact.confidence} confidence</span>
            </div>
            <div className="source-snippet">
              <strong>{fact.document}</strong>
              <p>
                {fact.page} · {fact.snippet}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function ChecklistView({
  workspace,
  selectedChecklistId,
  onSelectChecklist,
}: {
  workspace: ApplicationWorkspaceDemo;
  selectedChecklistId: string | null;
  onSelectChecklist: (itemId: string) => void;
}) {
  return (
    <div className="facts-layout">
      <div className="facts-summary">
        <div className="stack-item">
          <h3>Filing gate state</h3>
          <div className="pill-row">
            <span className="pill verified">
              {workspace.checklist.filter((item) => item.state === "Verified").length} verified
            </span>
            <span className="pill active">
              {workspace.checklist.filter((item) => item.state === "Provisional").length} provisional
            </span>
            <span className="pill critical">
              {workspace.checklist.filter((item) => item.state === "Missing").length} blocking
            </span>
          </div>
        </div>
        <div className="stack-item">
          <h3>Release rule</h3>
          <p>A filing gate opens only when every gate-bound item is verified or explicitly waived.</p>
        </div>
      </div>

      <div className="facts-list">
        {workspace.checklist.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === selectedChecklistId ? "checklist-card selected" : "checklist-card"}
            onClick={() => onSelectChecklist(item.id)}
          >
            <div className="fact-card-header">
              <div>
                <h3>{item.label}</h3>
                <p>{item.note}</p>
              </div>
              <div className="pill-row">
                <span className={getChecklistStateClassName(item.state)}>{item.state}</span>
                <span className="pill">{item.gate}</span>
              </div>
            </div>
            <div className="fact-card-meta">
              <span>{item.owner}</span>
              <span>{item.linkedFact}</span>
            </div>
            <div className="source-snippet">
              <strong>Unblock action</strong>
              <p>{item.unblockAction}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function RisksView({
  workspace,
  selectedRiskId,
  onSelectRisk,
}: {
  workspace: ApplicationWorkspaceDemo;
  selectedRiskId: string | null;
  onSelectRisk: (riskId: string) => void;
}) {
  return (
    <div className="facts-layout">
      <div className="facts-summary">
        <div className="stack-item">
          <h3>Open risk lanes</h3>
          <div className="pill-row">
            <span className="pill critical">
              {workspace.risks.filter((risk) => risk.severity === "Critical").length} critical
            </span>
            <span className="pill significant">
              {workspace.risks.filter((risk) => risk.severity === "Significant").length} significant
            </span>
            <span className="pill active">
              {workspace.risks.filter((risk) => risk.severity === "Advisory").length} advisory
            </span>
          </div>
        </div>
        <div className="stack-item">
          <h3>Escalation rule</h3>
          <p>Keep the filing gate anchored to the highest-severity open risk, not the longest document list.</p>
        </div>
      </div>

      <div className="facts-list">
        {workspace.risks.map((risk) => (
          <button
            key={risk.id}
            type="button"
            className={risk.id === selectedRiskId ? "risk-card selected" : "risk-card"}
            onClick={() => onSelectRisk(risk.id)}
          >
            <div className="fact-card-header">
              <div>
                <h3>{risk.title}</h3>
                <p>{risk.action}</p>
              </div>
              <div className="pill-row">
                <span className={getRiskSeverityClassName(risk.severity)}>{risk.severity}</span>
                <span className="pill">{risk.category}</span>
                <span className="pill active">{risk.status}</span>
              </div>
            </div>
            <div className="fact-card-meta">
              <span>{risk.owner}</span>
              <span>{risk.reviewWindow}</span>
            </div>
            <div className="source-snippet">
              <strong>Basis</strong>
              <p>{risk.basis}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function FormView({
  workspace,
  selectedFormFieldId,
  onSelectFormField,
}: {
  workspace: ApplicationWorkspaceDemo;
  selectedFormFieldId: string | null;
  onSelectFormField: (fieldId: string) => void;
}) {
  return (
    <div className="facts-layout">
      <div className="facts-summary">
        <div className="stack-item">
          <h3>Mapping state</h3>
          <div className="pill-row">
            <span className="pill verified">
              {workspace.form.filter((field) => field.state === "Ready").length} ready
            </span>
            <span className="pill active">
              {workspace.form.filter((field) => field.state === "Needs Review").length} review
            </span>
            <span className="pill critical">
              {workspace.form.filter((field) => field.state === "Blocked").length} blocked
            </span>
          </div>
        </div>
        <div className="stack-item">
          <h3>Mapping rule</h3>
          <p>Fields should inherit from the strongest available fact and surface blockers before manual entry spreads.</p>
        </div>
      </div>

      <div className="facts-list">
        {workspace.form.map((field) => (
          <button
            key={field.id}
            type="button"
            className={field.id === selectedFormFieldId ? "form-card selected" : "form-card"}
            onClick={() => onSelectFormField(field.id)}
          >
            <div className="fact-card-header">
              <div>
                <h3>{field.label}</h3>
                <p>{field.suggestedValue}</p>
              </div>
              <div className="pill-row">
                <span className={getFormStateClassName(field.state)}>{field.state}</span>
                <span className="pill">{field.section}</span>
              </div>
            </div>
            <div className="fact-card-meta">
              <span>{field.mappedFact}</span>
              <span>{field.sourceType}</span>
            </div>
            <div className="source-snippet">
              <strong>Next action</strong>
              <p>{field.nextAction}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function FactInspector({ fact }: { fact: WorkspaceFact | null }) {
  if (!fact) {
    return (
      <div className="stack-item">
        <h3>No fact selected</h3>
        <p>Select an assertion from the queue to inspect provenance and take a demo action.</p>
      </div>
    );
  }

  return (
    <div className="stack-list">
      <div className="stack-item">
        <h3>{fact.label}</h3>
        <p>{fact.value}</p>
        <div className="pill-row">
          <span className={getFactToneClassName(fact.status)}>{fact.status}</span>
          <span className={fact.quality === "Operationally Reliable" ? "pill verified" : "pill active"}>
            {fact.quality}
          </span>
          <span className="pill">{fact.confidence} confidence</span>
        </div>
      </div>

      <div className="stack-item">
        <h3>Provenance</h3>
        <p>{fact.source}</p>
        <p>{fact.assertionMethod}</p>
      </div>

      <div className="stack-item">
        <h3>Source trace</h3>
        <p>
          {fact.document} · {fact.page}
        </p>
        <div className="source-snippet inspector-snippet">
          <p>{fact.snippet}</p>
        </div>
      </div>

      <div className="stack-item">
        <h3>Review focus</h3>
        <p>{fact.question}</p>
        <p>{fact.nextAction}</p>
      </div>

      <div className="inspector-actions">
        <button type="button" className="decision-button approve">
          Confirm
        </button>
        <button type="button" className="decision-button revise">
          Correct
        </button>
        <button type="button" className="decision-button reject">
          Reject
        </button>
      </div>
    </div>
  );
}

function ChecklistInspector({ item }: { item: WorkspaceChecklistItem | null }) {
  if (!item) {
    return (
      <div className="stack-item">
        <h3>No checklist item selected</h3>
        <p>Select a gate item to inspect its owner, linked fact, and unblock path.</p>
      </div>
    );
  }

  return (
    <div className="stack-list">
      <div className="stack-item">
        <h3>{item.label}</h3>
        <p>{item.note}</p>
        <div className="pill-row">
          <span className={getChecklistStateClassName(item.state)}>{item.state}</span>
          <span className="pill">{item.gate}</span>
        </div>
      </div>

      <div className="stack-item">
        <h3>Ownership</h3>
        <p>{item.owner}</p>
        <p>Linked fact: {item.linkedFact}</p>
      </div>

      <div className="stack-item">
        <h3>Gate reasoning</h3>
        <p>{item.rationale}</p>
      </div>

      <div className="stack-item">
        <h3>Unblock path</h3>
        <p>{item.unblockAction}</p>
      </div>

      <div className="inspector-actions">
        <button type="button" className="decision-button approve">
          Mark ready
        </button>
        <button type="button" className="decision-button revise">
          Hold review
        </button>
        <button type="button" className="decision-button reject">
          Keep blocked
        </button>
      </div>
    </div>
  );
}

function RiskInspector({ risk }: { risk: WorkspaceRisk | null }) {
  if (!risk) {
    return (
      <div className="stack-item">
        <h3>No risk selected</h3>
        <p>Select a risk item to review basis, impact, and the proposed mitigation path.</p>
      </div>
    );
  }

  return (
    <div className="stack-list">
      <div className="stack-item">
        <h3>{risk.title}</h3>
        <p>{risk.action}</p>
        <div className="pill-row">
          <span className={getRiskSeverityClassName(risk.severity)}>{risk.severity}</span>
          <span className="pill">{risk.category}</span>
          <span className="pill active">{risk.status}</span>
        </div>
      </div>

      <div className="stack-item">
        <h3>Ownership and timing</h3>
        <p>{risk.owner}</p>
        <p>{risk.reviewWindow}</p>
      </div>

      <div className="stack-item">
        <h3>Reasoning</h3>
        <p>{risk.basis}</p>
        <p>{risk.impact}</p>
      </div>

      <div className="stack-item">
        <h3>Mitigation path</h3>
        <p>{risk.recommendedPath}</p>
      </div>

      <div className="inspector-actions">
        <button type="button" className="decision-button approve">
          Accept path
        </button>
        <button type="button" className="decision-button revise">
          Re-route
        </button>
        <button type="button" className="decision-button reject">
          Escalate
        </button>
      </div>
    </div>
  );
}

function FormInspector({ field }: { field: WorkspaceFormField | null }) {
  if (!field) {
    return (
      <div className="stack-item">
        <h3>No form field selected</h3>
        <p>Select a field to inspect its mapped fact, suggested value, and blocker state.</p>
      </div>
    );
  }

  return (
    <div className="stack-list">
      <div className="stack-item">
        <h3>{field.label}</h3>
        <p>{field.suggestedValue}</p>
        <div className="pill-row">
          <span className={getFormStateClassName(field.state)}>{field.state}</span>
          <span className="pill">{field.section}</span>
        </div>
      </div>

      <div className="stack-item">
        <h3>Mapping source</h3>
        <p>{field.mappedFact}</p>
        <p>{field.sourceType}</p>
      </div>

      <div className="stack-item">
        <h3>Blocker reasoning</h3>
        <p>{field.blockerReason}</p>
      </div>

      <div className="stack-item">
        <h3>Next action</h3>
        <p>{field.nextAction}</p>
      </div>

      <div className="inspector-actions">
        <button type="button" className="decision-button approve">
          Accept value
        </button>
        <button type="button" className="decision-button revise">
          Edit mapping
        </button>
        <button type="button" className="decision-button reject">
          Keep blocked
        </button>
      </div>
    </div>
  );
}

function InspectorList({
  items,
}: {
  items: Array<{
    title: string;
    detail: string;
    tone: "verified" | "active" | "critical" | "significant";
  }>;
}) {
  return (
    <div className="stack-list">
      {items.map((item) => (
        <div className="stack-item" key={`${item.title}-${item.detail}`}>
          <h3>{item.title}</h3>
          <p>{item.detail}</p>
          <div className="pill-row">
            <span className={`pill ${item.tone}`}>{item.tone}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function getFactToneClassName(status: WorkspaceFact["status"]) {
  if (status === "Verified") {
    return "pill verified";
  }

  if (status === "Disputed") {
    return "pill critical";
  }

  return "pill active";
}

function getChecklistStateClassName(state: WorkspaceChecklistItem["state"]) {
  if (state === "Verified") {
    return "pill verified";
  }

  if (state === "Missing") {
    return "pill critical";
  }

  return "pill active";
}

function getRiskSeverityClassName(severity: WorkspaceRisk["severity"]) {
  if (severity === "Critical") {
    return "pill critical";
  }

  if (severity === "Significant") {
    return "pill significant";
  }

  return "pill active";
}

function getFormStateClassName(state: WorkspaceFormField["state"]) {
  if (state === "Ready") {
    return "pill verified";
  }

  if (state === "Blocked") {
    return "pill critical";
  }

  return "pill active";
}

function getInspectorTitle(activeView: WorkspaceView) {
  switch (activeView) {
    case "Readiness":
      return "Blockers";
    case "Evidence":
      return "Evidence inspector";
    case "Facts":
      return "Fact provenance";
    case "Checklist":
      return "Filing gate";
    case "Risks":
      return "Risk reasoning";
    case "Form":
      return "Field mapping";
    default:
      return "Inspector";
  }
}
