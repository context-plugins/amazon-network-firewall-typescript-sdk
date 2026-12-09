import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ruleOrderStatefulRuleOptionsSchema,
  type RuleOrderStatefulRuleOptions,
} from "./rule-order-stateful-rule-options.js";

export type StatefulRuleOptions = {
  /**
   * Indicates how to manage the order of the rule evaluation for the rule group.
   * DEFAULT_ACTION_ORDER is the default behavior. Stateful rules are provided to the rule engine as
   * Suricata compatible strings, and Suricata evaluates them based on certain settings. For more
   * information, see Evaluation order for stateful rules in the Network Firewall Developer Guide.
   */
  ruleOrder?: RuleOrderStatefulRuleOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statefulRuleOptionsSchema: Schema<StatefulRuleOptions> = s.object<StatefulRuleOptions>(
  {
    ruleOrder: s.optional(s.lazy(() => ruleOrderStatefulRuleOptionsSchema)),
    _keysMap: {
      ruleOrder: "RuleOrder",
    },
  },
  { additionalProperties: s.json() },
);
