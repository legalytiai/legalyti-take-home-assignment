// Types for the seed data in data/. The files there match these shapes.

export type Role = "ADMIN" | "ATTORNEY" | "PARALEGAL" | "CLIENT";

export type Firm = {
  id: string;
  name: string;
  city: string;
  practiceAreas: string[];
  createdAt: string;
};

export type User = {
  id: string;
  firmId: string;
  name: string;
  email: string;
  role: Role;
  status: "ACTIVE" | "INVITED" | "ARCHIVED";
  createdAt: string;
  /** Clients only: the matters this client can see. */
  matterIds?: string[];
};

export type Matter = {
  id: string;
  firmId: string;
  title: string;
  clientName: string;
  caseType: string;
  stage: "Intake" | "Drafting" | "Review" | "Filed" | "Decided";
  status: "OPEN" | "CLOSED";
  outcome: "APPROVED" | "DENIED" | "WITHDRAWN" | null;
  attorneyId: string;
  paralegalId: string;
  feeAmount: number;
  openedAt: string;
  closedAt: string | null;
};

export type Lead = {
  id: string;
  firmId: string;
  name: string;
  source: "Website" | "Referral" | "Mobile app" | "Phone";
  caseType: string;
  status: "NEW" | "CONTACTED" | "CONSULT_BOOKED" | "RETAINED" | "LOST";
  createdAt: string;
  /** Set when the lead became a matter. */
  matterId: string | null;
};

export type Payment = {
  id: string;
  firmId: string;
  matterId: string;
  amount: number;
  status: "PAID" | "PENDING" | "FAILED" | "REFUNDED";
  dueAt: string;
  paidAt: string | null;
};

export type Deadline = {
  id: string;
  firmId: string;
  matterId: string;
  title: string;
  assigneeId: string;
  dueAt: string;
  completedAt: string | null;
};

export type RoleDefinition = {
  role: Role;
  label: string;
  description: string;
  permissions: string[];
};

// AI editor

export type DocParagraph = {
  id: string;
  kind: "h1" | "h2" | "p" | "li";
  text: string;
};

export type EditorDocument = {
  id: string;
  title: string;
  paragraphs: DocParagraph[];
};

export type Suggestion = {
  id: string;
  /** The instruction that produced this suggestion. */
  instruction: string;
  /** "replace" changes a paragraph. "insert" adds a new paragraph after it. */
  kind: "replace" | "insert";
  paragraphId: string;
  /** The paragraph text the suggestion was written against. Empty for "insert". */
  original: string;
  suggested: string;
  reason: string;
};

export type DocVersion = {
  number: number;
  savedAt: string;
  author: string;
  name: string;
  /** Paragraph id to text. A paragraph that is not listed did not exist in this version. */
  snapshot: Record<string, string>;
  changes: { paragraphId: string | null; by: "upload" | "manual" | "ai" }[];
};

// Leads (challenge 4)

/** One row for each lead in leads.json. */
export type LeadDetails = {
  leadId: string;
  firmId: string;
  /** A lead has an email, a phone number, or both. */
  email: string | null;
  phone: string | null;
  /** A language code: "en", "es", "zh", "hi" or "ar". */
  language: string;
  /** What the person wrote to the firm. */
  message: string;
  /** The staff member who owns the lead. A new lead has no owner. */
  assigneeId: string | null;
  lastContactAt: string | null;
};

// Retainers and receipts (challenge 5)

export type RetainerTemplate = {
  id: string;
  title: string;
  /** The text has placeholders such as {{client.name}}. */
  paragraphs: DocParagraph[];
  /** Terms that the agreement includes for some case types only. */
  extraTerms: { id: string; caseTypes: string[]; text: string }[];
};

export type FirmBilling = {
  firmId: string;
  legalName: string;
  addressLines: string[];
  phone: string;
  billingEmail: string;
  /** The letters that start a receipt number, for example "HL". */
  receiptPrefix: string;
  /** The last receipt number the firm used on paper. The next receipt is one more. */
  lastPaperReceiptNumber: number;
};
