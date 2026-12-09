import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProxyRuleCondition = {
  /** Defines how to perform a match. */
  conditionOperator?: string;
  /** Defines what is to be matched. */
  conditionKey?: string;
  /** Specifes the exact value that needs to be matched against. */
  conditionValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyRuleConditionSchema: Schema<ProxyRuleCondition> = s.object<ProxyRuleCondition>(
  {
    conditionOperator: s.optional(s.string()),
    conditionKey: s.optional(s.string()),
    conditionValues: s.optional(s.array(s.string())),
    _keysMap: {
      conditionOperator: "ConditionOperator",
      conditionKey: "ConditionKey",
      conditionValues: "ConditionValues",
    },
  },
  { additionalProperties: s.json() },
);
