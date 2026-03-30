export type EntityId = string;

export interface AuditFields {
  createdAt: string;
  updatedAt: string;
}

export interface Person extends AuditFields {
  id: EntityId;
  kind: "person";
  displayName: string;
}

export interface Organisation extends AuditFields {
  id: EntityId;
  kind: "organisation";
  legalName: string;
}

export interface Enquiry extends AuditFields {
  id: EntityId;
  reference: string;
  sourceChannel: "email" | "web_form" | "whatsapp";
  summary: string;
  status: "received" | "pending_consent" | "pending_screening" | "awaiting_clarification" | "escalated" | "rejected" | "expired";
}

export interface Matter extends AuditFields {
  id: EntityId;
  reference: string;
  title: string;
  status: "open" | "pending" | "on_hold" | "closed";
}

export interface Application extends AuditFields {
  id: EntityId;
  matterId: EntityId;
  reference: string;
  title: string;
  routeKey: string;
  routeLabel: string;
  status: "draft" | "collecting_evidence" | "review_in_progress" | "ready_for_filing";
}
