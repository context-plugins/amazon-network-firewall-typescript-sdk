import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firewallRulesSourceSchema, type FirewallRulesSource } from "./firewall-rules-source.js";
import { referenceSetsSchema, type ReferenceSets } from "./reference-sets.js";
import { ruleVariablesSchema, type RuleVariables } from "./rule-variables.js";

export type FirewallRuleGroup = {
  rulesSource: FirewallRulesSource;
  ruleVariables?: RuleVariables;
  referenceSets?: ReferenceSets;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallRuleGroupSchema: Schema<FirewallRuleGroup> = s.object<FirewallRuleGroup>(
  {
    rulesSource: firewallRulesSourceSchema,
    ruleVariables: s.optional(s.lazy(() => ruleVariablesSchema)),
    referenceSets: s.optional(s.lazy(() => referenceSetsSchema)),
    _keysMap: {
      rulesSource: "RulesSource",
      ruleVariables: "RuleVariables",
      referenceSets: "ReferenceSets",
    },
  },
  { additionalProperties: s.json() },
);
