import { describe, expect, it } from "vitest";
import { applicationWorkspaceById, applications, enquiries, matters } from "./demo-data";

describe("demo data", () => {
  it("keeps the primary application workspace wired", () => {
    expect(enquiries.length).toBeGreaterThan(0);
    expect(matters.length).toBeGreaterThan(0);
    expect(applications.length).toBeGreaterThan(0);
    expect(applicationWorkspaceById["app-001"]?.facts.length).toBeGreaterThan(0);
    expect(applicationWorkspaceById["app-001"]?.form.length).toBeGreaterThan(0);
  });
});
