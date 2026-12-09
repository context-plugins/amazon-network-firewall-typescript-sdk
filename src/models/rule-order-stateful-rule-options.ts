import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates how to manage the order of the rule evaluation for the rule group. DEFAULT_ACTION_ORDER
 * is the default behavior. Stateful rules are provided to the rule engine as Suricata compatible
 * strings, and Suricata evaluates them based on certain settings. For more information, see
 * Evaluation order for stateful rules in the Network Firewall Developer Guide.
 */
export const RuleOrderStatefulRuleOptions = {
  DefaultActionOrder: "DEFAULT_ACTION_ORDER",
  StrictOrder: "STRICT_ORDER",
} as const;
export type RuleOrderStatefulRuleOptions =
  | (typeof RuleOrderStatefulRuleOptions)[keyof typeof RuleOrderStatefulRuleOptions]
  | (string & {});

export const ruleOrderStatefulRuleOptionsSchema: EnumSchema<RuleOrderStatefulRuleOptions> =
  s.enumOf<RuleOrderStatefulRuleOptions>(RuleOrderStatefulRuleOptions);
