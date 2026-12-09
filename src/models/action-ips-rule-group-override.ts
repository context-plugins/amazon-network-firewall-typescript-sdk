import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action that changes the rule group from DROP to ALERT. This only applies to managed rule
 * groups.
 */
export const ActionIpsRuleGroupOverride = {
  DropToAlert: "DROP_TO_ALERT",
} as const;
export type ActionIpsRuleGroupOverride =
  | (typeof ActionIpsRuleGroupOverride)[keyof typeof ActionIpsRuleGroupOverride]
  | (string & {});

export const actionIpsRuleGroupOverrideSchema: EnumSchema<ActionIpsRuleGroupOverride> =
  s.enumOf<ActionIpsRuleGroupOverride>(ActionIpsRuleGroupOverride);
