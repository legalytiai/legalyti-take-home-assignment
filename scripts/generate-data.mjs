// Writes the seed data for firms, users, matters, leads, payments and deadlines.
// The output is fixed: the same seed number gives the same files every time.
// The files are already in data/. You do not need to run this script.
// Run "npm run seed" only if you change it.

import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "data");

// A small seeded random number generator (mulberry32).
function rng(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = rng(20261206);
const pick = (list) => list[Math.floor(random() * list.length)];
const between = (min, max) => min + Math.floor(random() * (max - min + 1));
/** Pick by weight: weighted([["A", 3], ["B", 1]]) returns "A" three times in four. */
function weighted(pairs) {
  const total = pairs.reduce((sum, [, w]) => sum + w, 0);
  let roll = random() * total;
  for (const [value, w] of pairs) {
    roll -= w;
    if (roll < 0) return value;
  }
  return pairs[pairs.length - 1][0];
}

const DAY = 24 * 60 * 60 * 1000;
const START = Date.parse("2025-12-01T15:00:00.000Z");
const END = Date.parse("2026-11-30T15:00:00.000Z"); // "today" in the seed data
const iso = (ms) => new Date(ms).toISOString();
const id = (prefix, n) => `${prefix}_${String(n).padStart(4, "0")}`;

const FIRST = ["Maya", "Luis", "Priya", "Daniel", "Amara", "Kenji", "Sofia", "Omar", "Hannah", "Mateo", "Ines", "Tariq", "Grace", "Viktor", "Leila", "Samuel", "Noor", "Elena", "Jonah", "Mei", "Andre", "Fatima", "Ravi", "Clara", "Idris", "Yuki", "Paolo", "Zainab", "Marta", "Dev"];
const LAST = ["Okafor", "Reyes", "Shah", "Lindqvist", "Mensah", "Tanaka", "Moretti", "Haddad", "Becker", "Alvarez", "Duarte", "Rahman", "Whitfield", "Novak", "Farouk", "Osei", "Qureshi", "Petrova", "Abrams", "Chen", "Baptiste", "Siddiqui", "Iyer", "Fontaine", "Bello", "Sato", "Ricci", "Hussain", "Kowalski", "Kapoor"];
const fullName = () => `${pick(FIRST)} ${pick(LAST)}`;
const emailOf = (name, domain) => `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@${domain}`;

const FIRMS = [
  {
    id: "firm_harbor",
    name: "Harbor & Lane LLP",
    city: "Seattle, WA",
    domain: "harborlane.example",
    practiceAreas: ["H-1B", "O-1", "EB-1A", "L-1", "TN"],
    createdAt: "2024-03-11T17:00:00.000Z",
    staff: { ADMIN: 2, ATTORNEY: 5, PARALEGAL: 4 },
    matters: 210,
    leads: 340,
    // This firm grows through the year and collects most of its fees.
    growth: 1.6,
    paidRate: 0.86,
  },
  {
    id: "firm_northgate",
    name: "Northgate Immigration Law",
    city: "Austin, TX",
    domain: "northgate.example",
    practiceAreas: ["Family", "Naturalization", "H-1B", "Asylum"],
    createdAt: "2025-01-20T17:00:00.000Z",
    staff: { ADMIN: 1, ATTORNEY: 3, PARALEGAL: 2 },
    matters: 120,
    leads: 260,
    // This firm is flat through the year and has more failed payments.
    growth: 1.0,
    paidRate: 0.7,
  },
];

const FEES = { "H-1B": 3800, "O-1": 7500, "EB-1A": 11000, "L-1": 6200, TN: 2400, Family: 3200, Naturalization: 1800, Asylum: 5200 };
const STAGES = ["Intake", "Drafting", "Review", "Filed", "Decided"];
const DEADLINE_TITLES = ["Collect client documents", "Draft the petition letter", "Attorney review", "File with USCIS", "Answer the request for evidence", "Send the status update"];

const firms = [];
const users = [];
const matters = [];
const leads = [];
const payments = [];
const deadlines = [];
let userN = 0;
let matterN = 0;
let leadN = 0;
let paymentN = 0;
let deadlineN = 0;

/** A date in the year. A growth above 1 puts more dates late in the year. */
function dateInYear(growth) {
  const position = Math.pow(random(), 1 / growth);
  return START + Math.floor(position * (END - START));
}

for (const firm of FIRMS) {
  firms.push({ id: firm.id, name: firm.name, city: firm.city, practiceAreas: firm.practiceAreas, createdAt: firm.createdAt });

  const staff = { ADMIN: [], ATTORNEY: [], PARALEGAL: [] };
  for (const role of ["ADMIN", "ATTORNEY", "PARALEGAL"]) {
    for (let i = 0; i < firm.staff[role]; i++) {
      const name = fullName();
      const user = { id: id("user", ++userN), firmId: firm.id, name, email: emailOf(name, firm.domain), role, status: "ACTIVE", createdAt: iso(Date.parse(firm.createdAt) + between(0, 200) * DAY) };
      users.push(user);
      staff[role].push(user);
    }
  }
  // One person who was invited and has not signed in, and one who left.
  const invited = fullName();
  users.push({ id: id("user", ++userN), firmId: firm.id, name: invited, email: emailOf(invited, firm.domain), role: "PARALEGAL", status: "INVITED", createdAt: iso(END - 6 * DAY) });
  const left = fullName();
  users.push({ id: id("user", ++userN), firmId: firm.id, name: left, email: emailOf(left, firm.domain), role: "ATTORNEY", status: "ARCHIVED", createdAt: iso(Date.parse(firm.createdAt) + 30 * DAY) });

  const firmMatters = [];
  for (let i = 0; i < firm.matters; i++) {
    const caseType = pick(firm.practiceAreas);
    const openedAt = dateInYear(firm.growth);
    const ageDays = Math.floor((END - openedAt) / DAY);
    // Older matters are further along.
    const stageIndex = Math.min(4, Math.floor(ageDays / between(35, 80)));
    const stage = STAGES[stageIndex];
    const closed = stage === "Decided";
    const clientName = fullName();
    const matter = {
      id: id("matter", ++matterN),
      firmId: firm.id,
      title: `${clientName.split(" ")[1]} ${caseType}`,
      clientName,
      caseType,
      stage,
      status: closed ? "CLOSED" : "OPEN",
      outcome: closed ? weighted([["APPROVED", 78], ["DENIED", 14], ["WITHDRAWN", 8]]) : null,
      attorneyId: pick(staff.ATTORNEY).id,
      paralegalId: pick(staff.PARALEGAL).id,
      feeAmount: Math.round((FEES[caseType] * (0.85 + random() * 0.4)) / 50) * 50,
      openedAt: iso(openedAt),
      closedAt: closed ? iso(Math.min(END, openedAt + between(150, 300) * DAY)) : null,
    };
    matters.push(matter);
    firmMatters.push(matter);

    // Two payments for each matter: half at the start, half at filing.
    for (let part = 0; part < 2; part++) {
      const dueAt = openedAt + (part === 0 ? 7 : 75) * DAY;
      let status = "PENDING";
      let paidAt = null;
      if (dueAt < END) {
        status = weighted([["PAID", firm.paidRate * 100], ["FAILED", (1 - firm.paidRate) * 60], ["PENDING", (1 - firm.paidRate) * 30], ["REFUNDED", 2]]);
        if (status === "PAID" || status === "REFUNDED") paidAt = iso(Math.min(END, dueAt + between(-3, 12) * DAY));
      }
      payments.push({ id: id("payment", ++paymentN), firmId: firm.id, matterId: matter.id, amount: matter.feeAmount / 2, status, dueAt: iso(dueAt), paidAt });
    }

    // One deadline for each stage the matter reached, plus the next one.
    for (let step = 0; step <= Math.min(stageIndex + 1, DEADLINE_TITLES.length - 1); step++) {
      const dueAt = openedAt + (step + 1) * between(18, 32) * DAY;
      const done = step <= stageIndex && dueAt < END;
      // About one in six finished deadlines was late.
      const lateBy = random() < 0.17 ? between(1, 14) : -between(0, 6);
      deadlines.push({
        id: id("deadline", ++deadlineN),
        firmId: firm.id,
        matterId: matter.id,
        title: DEADLINE_TITLES[step],
        assigneeId: step % 2 === 0 ? matter.paralegalId : matter.attorneyId,
        dueAt: iso(dueAt),
        completedAt: done ? iso(Math.min(END, dueAt + lateBy * DAY)) : null,
      });
    }
  }

  // Leads. Each matter came from one retained lead. The other leads did not become matters.
  for (const matter of firmMatters) {
    leads.push({ id: id("lead", ++leadN), firmId: firm.id, name: matter.clientName, source: weighted([["Website", 40], ["Referral", 30], ["Mobile app", 20], ["Phone", 10]]), caseType: matter.caseType, status: "RETAINED", createdAt: iso(Date.parse(matter.openedAt) - between(3, 30) * DAY), matterId: matter.id });
  }
  for (let i = firmMatters.length; i < firm.leads; i++) {
    const createdAt = dateInYear(firm.growth);
    const recent = END - createdAt < 21 * DAY;
    leads.push({ id: id("lead", ++leadN), firmId: firm.id, name: fullName(), source: weighted([["Website", 55], ["Referral", 10], ["Mobile app", 25], ["Phone", 10]]), caseType: pick(firm.practiceAreas), status: recent ? weighted([["NEW", 50], ["CONTACTED", 30], ["CONSULT_BOOKED", 20]]) : weighted([["LOST", 75], ["CONTACTED", 15], ["CONSULT_BOOKED", 10]]), createdAt: iso(createdAt), matterId: null });
  }

  // Four clients who can sign in. Each one sees their own matters.
  for (const matter of firmMatters.filter((m) => m.status === "OPEN").slice(0, 4)) {
    users.push({ id: id("user", ++userN), firmId: firm.id, name: matter.clientName, email: emailOf(matter.clientName, "mail.example"), role: "CLIENT", status: "ACTIVE", createdAt: matter.openedAt, matterIds: [matter.id] });
  }
}

leads.sort((a, b) => a.createdAt.localeCompare(b.createdAt));

for (const [name, rows] of Object.entries({ firms, users, matters, leads, payments, deadlines })) {
  fs.writeFileSync(path.join(OUT, `${name}.json`), JSON.stringify(rows, null, 1) + "\n");
  console.log(`${name}: ${rows.length}`);
}
