/** Plan limits that are checked on the server. */

export type PlanName = "free" | "pro";

export const FREE_LIMITS = {
  contracts: 3,
  invoices: 3,
} as const;

export function isPro(plan: string): boolean {
  return plan === "pro" || plan === "business";
}
