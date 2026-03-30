import type { Application, Enquiry, Matter, Organisation, Person } from "@xeni/domain";

export interface WorkspaceFact {
  id: string;
  label: string;
  value: string;
  quality: "Operationally Reliable" | "Provisionally Usable";
  status: "Verified" | "Needs Review" | "Disputed";
  source: string;
  assertionMethod: string;
  document: string;
  page: string;
  snippet: string;
  confidence: "High" | "Medium";
  question: string;
  nextAction: string;
}

export interface WorkspaceChecklistItem {
  id: string;
  label: string;
  state: "Verified" | "Provisional" | "Missing";
  note: string;
  gate: "Filing gate" | "Pre-submit review";
  owner: string;
  linkedFact: string;
  rationale: string;
  unblockAction: string;
}

export interface WorkspaceRisk {
  id: string;
  severity: "Critical" | "Significant" | "Advisory";
  status: "Open" | "Mitigated";
  category: "Eligibility" | "Evidence" | "Process";
  title: string;
  action: string;
  owner: string;
  basis: string;
  impact: string;
  recommendedPath: string;
  reviewWindow: string;
}

export interface WorkspaceFormField {
  id: string;
  section: string;
  label: string;
  mappedFact: string;
  sourceType: "Verified fact" | "Provisional fact" | "Manual reasoning";
  suggestedValue: string;
  state: "Ready" | "Needs Review" | "Blocked";
  blockerReason: string;
  nextAction: string;
}

export interface ApplicationWorkspaceDemo {
  applicationId: string;
  readiness: {
    verified: number;
    provisional: number;
    missing: number;
    blockers: string[];
  };
  facts: WorkspaceFact[];
  checklist: WorkspaceChecklistItem[];
  risks: WorkspaceRisk[];
  evidence: Array<{
    id: string;
    title: string;
    owner: string;
    state: "Classified" | "Needs Review";
    category: "Identity" | "Relationship" | "Financial" | "Unclassified";
    pages: number;
    preview: string;
  }>;
  form: WorkspaceFormField[];
}

export const enquiries: Enquiry[] = [
  {
    id: "enq-001",
    reference: "ENQ-2026-001",
    sourceChannel: "email",
    summary: "Skilled Worker extension with dependant spouse and child.",
    status: "escalated",
    createdAt: "2026-03-28T09:00:00Z",
    updatedAt: "2026-03-28T10:15:00Z",
  },
  {
    id: "enq-002",
    reference: "ENQ-2026-002",
    sourceChannel: "whatsapp",
    summary: "Naturalisation eligibility unclear due to absences.",
    status: "awaiting_clarification",
    createdAt: "2026-03-29T08:20:00Z",
    updatedAt: "2026-03-29T09:40:00Z",
  },
  {
    id: "enq-003",
    reference: "ENQ-2026-003",
    sourceChannel: "web_form",
    summary: "Visitor visa support request outside firm scope.",
    status: "rejected",
    createdAt: "2026-03-29T11:00:00Z",
    updatedAt: "2026-03-29T11:25:00Z",
  },
];

export const matters: Matter[] = [
  {
    id: "mat-001",
    reference: "MTR-2026-0142",
    title: "Zhang Wei family relocation",
    status: "open",
    createdAt: "2026-03-28T10:30:00Z",
    updatedAt: "2026-03-30T08:50:00Z",
  },
  {
    id: "mat-002",
    reference: "MTR-2026-0149",
    title: "Maria Garcia naturalisation",
    status: "pending",
    createdAt: "2026-03-29T09:20:00Z",
    updatedAt: "2026-03-30T07:15:00Z",
  },
];

export const applications: Application[] = [
  {
    id: "app-001",
    matterId: "mat-001",
    reference: "APP-0142-01",
    title: "Zhang Wei Skilled Worker extension",
    routeKey: "skilled_worker_extension",
    routeLabel: "Skilled Worker Extension",
    status: "review_in_progress",
    createdAt: "2026-03-28T11:00:00Z",
    updatedAt: "2026-03-30T08:45:00Z",
  },
  {
    id: "app-002",
    matterId: "mat-001",
    reference: "APP-0142-02",
    title: "Li Ming dependant application",
    routeKey: "skilled_worker_dependant",
    routeLabel: "Skilled Worker Dependant",
    status: "collecting_evidence",
    createdAt: "2026-03-28T11:30:00Z",
    updatedAt: "2026-03-30T08:30:00Z",
  },
  {
    id: "app-003",
    matterId: "mat-002",
    reference: "APP-0149-01",
    title: "Maria Garcia naturalisation",
    routeKey: "naturalisation",
    routeLabel: "Naturalisation",
    status: "draft",
    createdAt: "2026-03-29T10:10:00Z",
    updatedAt: "2026-03-30T06:45:00Z",
  },
];

export const applicationWorkspaceById: Record<string, ApplicationWorkspaceDemo> = {
  "app-001": {
    applicationId: "app-001",
    readiness: {
      verified: 12,
      provisional: 3,
      missing: 2,
      blockers: ["Spouse marriage evidence still provisional", "Salary threshold risk unresolved"],
    },
    facts: [
      {
        id: "fact-001",
        label: "Current salary",
        value: "GBP 45,000",
        quality: "Operationally Reliable",
        status: "Verified",
        source: "CoS and employment letter",
        assertionMethod: "Cross-document match",
        document: "Employment letter v2",
        page: "Page 2",
        snippet: "Annual gross salary confirmed as GBP 45,000 effective from 1 February 2026.",
        confidence: "High",
        question: "Does the salary evidence align with the active certificate of sponsorship?",
        nextAction: "Keep mapped as filing-ready unless sponsor uploads a new CoS.",
      },
      {
        id: "fact-002",
        label: "Marriage date",
        value: "2017-06-18",
        quality: "Provisionally Usable",
        status: "Needs Review",
        source: "Client statement in email thread",
        assertionMethod: "Inbox extraction",
        document: "Forwarded intake email",
        page: "Thread excerpt",
        snippet: "Client says they were married on 18 June 2017, but the scanned certificate needs date confirmation.",
        confidence: "Medium",
        question: "Is the date consistent with the uploaded marriage certificate scan?",
        nextAction: "Compare email assertion against the certificate image before releasing the dependant form field.",
      },
      {
        id: "fact-003",
        label: "Child date of birth",
        value: "2018-09-04",
        quality: "Operationally Reliable",
        status: "Verified",
        source: "Birth certificate",
        assertionMethod: "Primary document extraction",
        document: "Child birth certificate",
        page: "Page 1",
        snippet: "Date of birth recorded as 04 September 2018 in the primary civil record.",
        confidence: "High",
        question: "Any discrepancy between child passport and birth certificate?",
        nextAction: "No action unless the dependant bundle introduces a conflicting passport date.",
      },
      {
        id: "fact-004",
        label: "Maintenance coverage window",
        value: "24 days evidenced",
        quality: "Provisionally Usable",
        status: "Disputed",
        source: "Bank statements Jan-Mar",
        assertionMethod: "Timeline derivation",
        document: "Barclays statements batch",
        page: "Pages 4-11",
        snippet: "Visible balance continuity appears to break for four calendar days because one statement cycle is missing.",
        confidence: "Medium",
        question: "Do the uploaded statements satisfy the full 28-day maintenance rule for the dependant chain?",
        nextAction: "Request the missing statement segment or switch reasoning to sponsor certification if eligible.",
      },
    ],
    checklist: [
      {
        id: "chk-001",
        label: "Primary applicant identity",
        state: "Verified",
        note: "Passport and BRP reviewed.",
        gate: "Filing gate",
        owner: "Ops review",
        linkedFact: "Passport identity bundle",
        rationale: "Primary identity evidence is classified and the extracted identifiers align with the application record.",
        unblockAction: "No further action needed unless a refreshed passport is uploaded.",
      },
      {
        id: "chk-002",
        label: "Relationship evidence",
        state: "Provisional",
        note: "Marriage certificate still needs lawyer confirmation.",
        gate: "Pre-submit review",
        owner: "Case handler",
        linkedFact: "Marriage date",
        rationale: "The relationship chain exists, but the certificate extraction has not yet upgraded the source of truth.",
        unblockAction: "Confirm the marriage certificate scan and promote the linked fact to verified.",
      },
      {
        id: "chk-003",
        label: "Dependant maintenance coverage",
        state: "Missing",
        note: "Need bank statement continuity check.",
        gate: "Filing gate",
        owner: "Legal review",
        linkedFact: "Maintenance coverage window",
        rationale: "The current evidence set does not prove the full policy window, so submission should remain blocked.",
        unblockAction: "Obtain the missing statement period or document an allowed sponsor-certification fallback.",
      },
    ],
    risks: [
      {
        id: "risk-001",
        severity: "Significant",
        status: "Open",
        category: "Evidence",
        title: "Maintenance evidence may not cover dependant chain",
        action: "Review 28-day continuity and sponsor support route.",
        owner: "Ops review",
        basis: "Timeline derived from the uploaded statement batch shows a four-day continuity gap.",
        impact: "Dependant filing gate should stay closed until coverage is proven or policy fallback is selected.",
        recommendedPath: "Obtain the missing statement segment, then re-run continuity review before unlock.",
        reviewWindow: "Before pre-submit review",
      },
      {
        id: "risk-002",
        severity: "Advisory",
        status: "Open",
        category: "Evidence",
        title: "Marriage fact still provisional",
        action: "Confirm with primary evidence before filing gate.",
        owner: "Case handler",
        basis: "Date currently comes from intake email rather than a confirmed certificate extraction.",
        impact: "Dependant form mapping remains blocked and relationship evidence confidence stays low.",
        recommendedPath: "Validate certificate scan and then upgrade the fact from provisional to verified.",
        reviewWindow: "Next evidence triage pass",
      },
      {
        id: "risk-003",
        severity: "Critical",
        status: "Open",
        category: "Eligibility",
        title: "Sponsor update could invalidate current salary reasoning",
        action: "Reconfirm live CoS details before filing submission window.",
        owner: "Legal review",
        basis: "Current salary is consistent today, but sponsor-side updates would change threshold logic immediately.",
        impact: "Incorrect salary reasoning would affect the principal route and all linked dependant assumptions.",
        recommendedPath: "Freeze submission until sponsor data is reconfirmed within the final review window.",
        reviewWindow: "24 hours before submission",
      },
    ],
    evidence: [
      {
        id: "ev-001",
        title: "Passport bio page",
        owner: "Zhang Wei",
        state: "Classified",
        category: "Identity",
        pages: 2,
        preview: "Passport and BRP pairing ready for identity verification.",
      },
      {
        id: "ev-002",
        title: "Marriage certificate scan",
        owner: "Shared",
        state: "Needs Review",
        category: "Relationship",
        pages: 3,
        preview: "Certificate uploaded from email thread, ownership confirmed but review pending.",
      },
      {
        id: "ev-003",
        title: "Bank statements Jan-Mar",
        owner: "Zhang Wei",
        state: "Classified",
        category: "Financial",
        pages: 12,
        preview: "Financial evidence grouped but continuity check not yet resolved.",
      },
      {
        id: "ev-004",
        title: "Email attachment batch",
        owner: "Unknown",
        state: "Needs Review",
        category: "Unclassified",
        pages: 7,
        preview: "Forwarded intake attachments waiting for classification and owner attribution.",
      },
    ],
    form: [
      {
        id: "field-001",
        section: "Employment",
        label: "Current annual salary",
        mappedFact: "Current salary",
        sourceType: "Verified fact",
        suggestedValue: "GBP 45,000",
        state: "Ready",
        blockerReason: "None. Current salary fact is verified against sponsor evidence.",
        nextAction: "Keep the mapped value unless the sponsor uploads a refreshed certificate of sponsorship.",
      },
      {
        id: "field-002",
        section: "Relationship",
        label: "Date of marriage",
        mappedFact: "Marriage date",
        sourceType: "Provisional fact",
        suggestedValue: "2017-06-18",
        state: "Needs Review",
        blockerReason: "The mapped date still relies on inbox extraction instead of confirmed certificate evidence.",
        nextAction: "Validate the marriage certificate scan and then upgrade this field to ready.",
      },
      {
        id: "field-003",
        section: "Dependants",
        label: "Dependant maintenance",
        mappedFact: "Maintenance coverage window",
        sourceType: "Manual reasoning",
        suggestedValue: "Coverage not yet established",
        state: "Blocked",
        blockerReason: "The current evidence set does not support a filing-safe maintenance answer.",
        nextAction: "Resolve the missing statement period or choose an eligible sponsor-certification path before unlock.",
      },
      {
        id: "field-004",
        section: "Dependants",
        label: "Child date of birth",
        mappedFact: "Child date of birth",
        sourceType: "Verified fact",
        suggestedValue: "2018-09-04",
        state: "Ready",
        blockerReason: "None. Primary birth certificate extraction is consistent.",
        nextAction: "No action required unless a conflicting passport record appears.",
      },
    ],
  },
};


export const persons: Person[] = [
  {
    id: "prs-001",
    kind: "person",
    displayName: "Zhang Wei",
    createdAt: "2026-03-28T10:40:00Z",
    updatedAt: "2026-03-30T08:50:00Z",
  },
  {
    id: "prs-002",
    kind: "person",
    displayName: "Li Ming",
    createdAt: "2026-03-28T10:42:00Z",
    updatedAt: "2026-03-30T08:48:00Z",
  },
  {
    id: "prs-003",
    kind: "person",
    displayName: "Zhang Rui",
    createdAt: "2026-03-28T10:44:00Z",
    updatedAt: "2026-03-30T08:46:00Z",
  },
  {
    id: "prs-004",
    kind: "person",
    displayName: "Maria Garcia",
    createdAt: "2026-03-29T09:30:00Z",
    updatedAt: "2026-03-30T07:10:00Z",
  },
];

export const organisations: Organisation[] = [
  {
    id: "org-001",
    kind: "organisation",
    legalName: "Northern Grid Systems Ltd",
    createdAt: "2026-03-28T10:45:00Z",
    updatedAt: "2026-03-30T08:47:00Z",
  },
  {
    id: "org-002",
    kind: "organisation",
    legalName: "HM Government Sponsor Unit",
    createdAt: "2026-03-28T10:46:00Z",
    updatedAt: "2026-03-30T08:47:00Z",
  },
];

export const matterPeopleById: Record<string, string[]> = {
  "mat-001": ["prs-001", "prs-002", "prs-003"],
  "mat-002": ["prs-004"],
};

export const matterOrganisationsById: Record<string, string[]> = {
  "mat-001": ["org-001", "org-002"],
  "mat-002": [],
};

export const applicationPeopleById: Record<string, string[]> = {
  "app-001": ["prs-001"],
  "app-002": ["prs-002", "prs-003"],
  "app-003": ["prs-004"],
};

export const applicationOrganisationsById: Record<string, string[]> = {
  "app-001": ["org-001", "org-002"],
  "app-002": ["org-001"],
  "app-003": [],
};

export function getPeopleForMatter(matterId: string) {
  const ids = matterPeopleById[matterId] ?? [];
  return persons.filter((person) => ids.includes(person.id));
}

export function getOrganisationsForMatter(matterId: string) {
  const ids = matterOrganisationsById[matterId] ?? [];
  return organisations.filter((organisation) => ids.includes(organisation.id));
}

export function getPeopleForApplication(applicationId: string) {
  const ids = applicationPeopleById[applicationId] ?? [];
  return persons.filter((person) => ids.includes(person.id));
}

export function getOrganisationsForApplication(applicationId: string) {
  const ids = applicationOrganisationsById[applicationId] ?? [];
  return organisations.filter((organisation) => ids.includes(organisation.id));
}

export function getApplicationById(applicationId: string) {
  return applications.find((application) => application.id === applicationId);
}

export function getMatterById(matterId: string) {
  return matters.find((matter) => matter.id === matterId);
}
