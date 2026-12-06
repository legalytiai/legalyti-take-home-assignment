const DATE = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });
const MONEY = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** "2026-03-09T..." becomes "Mar 9, 2026". */
export function formatDate(iso: string | null): string {
  return iso ? DATE.format(new Date(iso)) : "";
}

/** 4500 becomes "$4,500". */
export function formatMoney(amount: number): string {
  return MONEY.format(amount);
}

/** "Maya Okafor" becomes "MO". */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}
