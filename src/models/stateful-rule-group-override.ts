import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type StatefulRuleGroupOverride = {
  /**
   * The action that changes the rule group from DROP to ALERT. This only applies to managed rule
   * groups.
   */
  action?: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statefulRuleGroupOverrideSchema: Schema<StatefulRuleGroupOverride> =
  s.object<StatefulRuleGroupOverride>(
    {
      action: s.optional(s.lazy(() => actionSchema)),
      _keysMap: {
        action: "Action",
      },
    },
    { additionalProperties: s.json() },
  );
