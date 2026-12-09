import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRuleGroup = {
  NetworkFirewall20201112DeleteRuleGroup: "NetworkFirewall_20201112.DeleteRuleGroup",
} as const;
export type XAmzTargetDeleteRuleGroup =
  | (typeof XAmzTargetDeleteRuleGroup)[keyof typeof XAmzTargetDeleteRuleGroup]
  | (string & {});

export const xAmzTargetDeleteRuleGroupSchema: EnumSchema<XAmzTargetDeleteRuleGroup> =
  s.enumOf<XAmzTargetDeleteRuleGroup>(XAmzTargetDeleteRuleGroup);
