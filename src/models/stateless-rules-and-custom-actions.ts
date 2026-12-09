import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customActionSchema, type CustomAction } from "./custom-action.js";
import { statelessRuleSchema, type StatelessRule } from "./stateless-rule.js";

export type StatelessRulesAndCustomActions = {
  /** Defines the set of stateless rules for use in a stateless rule group. */
  statelessRules: StatelessRule[];
  /**
   * Defines an array of individual custom action definitions that are available for use by the
   * stateless rules in this StatelessRulesAndCustomActions specification. You name each custom
   * action that you define, and then you can use it by name in your StatelessRule RuleDefinition
   * Actions specification.
   */
  customActions?: CustomAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statelessRulesAndCustomActionsSchema: Schema<StatelessRulesAndCustomActions> =
  s.object<StatelessRulesAndCustomActions>(
    {
      statelessRules: s.array(s.lazy(() => statelessRuleSchema)),
      customActions: s.optional(s.array(s.lazy(() => customActionSchema))),
      _keysMap: {
        statelessRules: "StatelessRules",
        customActions: "CustomActions",
      },
    },
    { additionalProperties: s.json() },
  );
