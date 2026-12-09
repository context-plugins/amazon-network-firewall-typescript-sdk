import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleDefinitionSchema, type RuleDefinition } from "./rule-definition.js";

export type StatelessRule = {
  ruleDefinition: RuleDefinition;
  /**
   * Indicates the order in which to run this rule relative to all of the rules that are defined for
   * a stateless rule group. Network Firewall evaluates the rules in a rule group starting with the
   * lowest priority setting. You must ensure that the priority settings are unique for the rule
   * group. Each stateless rule group uses exactly one StatelessRulesAndCustomActions object, and
   * each StatelessRulesAndCustomActions contains exactly one StatelessRules object. To ensure
   * unique priority settings for your rule groups, set unique priorities for the stateless rules
   * that you define inside any single Statele
   */
  priority: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statelessRuleSchema: Schema<StatelessRule> = s.object<StatelessRule>(
  {
    ruleDefinition: ruleDefinitionSchema,
    priority: s.int(),
    _keysMap: {
      ruleDefinition: "RuleDefinition",
      priority: "Priority",
    },
  },
  { additionalProperties: s.json() },
);
