import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether you want to apply allow, reject, alert, or drop behavior to the domains in your target
 * list. When logging is enabled and you choose Alert, traffic that matches the domain
 * specifications generates an alert in the firewall's logs. Then, traffic either passes, is
 * rejected, or drops based on other rules in the firewall policy.
 */
export const GeneratedRulesType = {
  Allowlist: "ALLOWLIST",
  Denylist: "DENYLIST",
  Rejectlist: "REJECTLIST",
  Alertlist: "ALERTLIST",
} as const;
export type GeneratedRulesType = (typeof GeneratedRulesType)[keyof typeof GeneratedRulesType] | (string & {});

export const generatedRulesTypeSchema: EnumSchema<GeneratedRulesType> =
  s.enumOf<GeneratedRulesType>(GeneratedRulesType);
