import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For a firewall engine rule group, the format in which to return the rules. Specify one of the
 * following values: FIREWALL_RULES - Returns the rules as structured FirewallRule objects.
 * RULES_STRING - Returns the rules as a Suricata-compatible firewall-mode rule string. If you don't
 * specify a format, Network Firewall returns the rules in the format you provided them in. This
 * setting applies only to FIREWALL and IPS rule groups; IPS engine rule groups support only
 * RULES_STRING.
 */
export const RuleOutputFormat = {
  FirewallRules: "FIREWALL_RULES",
  RulesString: "RULES_STRING",
} as const;
export type RuleOutputFormat = (typeof RuleOutputFormat)[keyof typeof RuleOutputFormat] | (string & {});

export const ruleOutputFormatSchema: EnumSchema<RuleOutputFormat> =
  s.enumOf<RuleOutputFormat>(RuleOutputFormat);
