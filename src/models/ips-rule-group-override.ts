import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionIpsRuleGroupOverrideSchema,
  type ActionIpsRuleGroupOverride,
} from "./action-ips-rule-group-override.js";

export type IpsRuleGroupOverride = {
  /**
   * The action that changes the rule group from DROP to ALERT. This only applies to managed rule
   * groups.
   */
  action?: ActionIpsRuleGroupOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipsRuleGroupOverrideSchema: Schema<IpsRuleGroupOverride> = s.object<IpsRuleGroupOverride>(
  {
    action: s.optional(s.lazy(() => actionIpsRuleGroupOverrideSchema)),
    _keysMap: {
      action: "Action",
    },
  },
  { additionalProperties: s.json() },
);
