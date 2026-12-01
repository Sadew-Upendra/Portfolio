import { WorkExperience, WorkRole } from "@/types";

// Dates are stored as "YYYY-MM" strings. Everything shown on screen
// (ranges, durations, ordering, "current") is derived from them, so the
// data can never disagree with itself.

const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

export const isValidMonth = (value: string) => MONTH_PATTERN.test(value);

const toIndex = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  return year * 12 + (month - 1);
};

const dateToIndex = (date: Date) => date.getUTCFullYear() * 12 + date.getUTCMonth();

export const isCurrentRole = (role: Pick<WorkRole, "end">) => !role.end;

export function formatMonth(value: string): string {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

export const formatRange = (start: string, end?: string) =>
  `${formatMonth(start)} — ${end ? formatMonth(end) : "Present"}`;

// Inclusive of both months (Jan–Mar = 3 months), the way LinkedIn counts.
export function monthsBetween(start: string, end: string | Date): number {
  const endIndex = typeof end === "string" ? toIndex(end) : dateToIndex(end);
  return Math.max(endIndex - toIndex(start) + 1, 1);
}

export function formatDuration(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (months) parts.push(`${months} mo${months > 1 ? "s" : ""}`);
  return parts.join(" ");
}

export const sortRoles = (roles: WorkRole[]) =>
  [...roles].sort((a, b) => toIndex(b.start) - toIndex(a.start));

export function getCompanyRange(company: WorkExperience): { start: string; end?: string } {
  const start = company.roles.map((r) => r.start).sort()[0];
  if (company.roles.some(isCurrentRole)) return { start };
  const ends = company.roles.map((r) => r.end as string).sort();
  return { start, end: ends[ends.length - 1] };
}

// Places you still work at come first, then by how recently you left;
// ties go to whichever you started most recently.
export function sortCompanies(list: WorkExperience[]): WorkExperience[] {
  const recency = (c: WorkExperience) => {
    const { end } = getCompanyRange(c);
    return end ? toIndex(end) : Number.POSITIVE_INFINITY;
  };
  const latestStart = (c: WorkExperience) => Math.max(...c.roles.map((r) => toIndex(r.start)));

  return [...list].sort((a, b) => {
    const diff = recency(b) - recency(a);
    return diff !== 0 ? diff : latestStart(b) - latestStart(a);
  });
}

// Returns a list of human-readable problems; empty means the data is valid.
// A test runs this over your real data, so a typo fails CI instead of production.
export function validateExperience(list: WorkExperience[]): string[] {
  const errors: string[] = [];
  const companyIds = new Set<string>();

  list.forEach((company) => {
    if (companyIds.has(company.id)) errors.push(`Duplicate company id: ${company.id}`);
    companyIds.add(company.id);
    if (company.roles.length === 0) errors.push(`${company.id}: has no roles`);

    const roleIds = new Set<string>();
    company.roles.forEach((role) => {
      const where = `${company.id}/${role.id}`;
      if (roleIds.has(role.id)) errors.push(`${where}: duplicate role id`);
      roleIds.add(role.id);

      if (!isValidMonth(role.start)) {
        errors.push(`${where}: start must look like "2025-06"`);
      } else if (role.end !== undefined) {
        if (!isValidMonth(role.end)) {
          errors.push(`${where}: end must look like "2025-06" (leave it out for a current role)`);
        } else if (role.end < role.start) {
          errors.push(`${where}: end is before start`);
        }
      }
    });
  });

  return errors;
}
