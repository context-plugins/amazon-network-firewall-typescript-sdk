import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceSetsSchema, type ReferenceSets } from "./reference-sets.js";
import { ruleVariablesSchema, type RuleVariables } from "./rule-variables.js";
import { rulesSourceSchema, type RulesSource } from "./rules-source.js";
import { statefulRuleOptionsSchema, type StatefulRuleOptions } from "./stateful-rule-options.js";

export type RuleGroup = {
  ruleVariables?: RuleVariables;
  referenceSets?: ReferenceSets;
  rulesSource: RulesSource;
  statefulRuleOptions?: StatefulRuleOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleGroupSchema: Schema<RuleGroup> = s.object<RuleGroup>(
  {
    ruleVariables: s.optional(s.lazy(() => ruleVariablesSchema)),
    referenceSets: s.optional(s.lazy(() => referenceSetsSchema)),
    rulesSource: rulesSourceSchema,
    statefulRuleOptions: s.optional(s.lazy(() => statefulRuleOptionsSchema)),
    _keysMap: {
      ruleVariables: "RuleVariables",
      referenceSets: "ReferenceSets",
      rulesSource: "RulesSource",
      statefulRuleOptions: "StatefulRuleOptions",
    },
  },
  { additionalProperties: s.json() },
);
