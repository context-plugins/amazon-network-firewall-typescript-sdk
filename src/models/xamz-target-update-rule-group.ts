import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateRuleGroup = {
  NetworkFirewall20201112UpdateRuleGroup: "NetworkFirewall_20201112.UpdateRuleGroup",
} as const;
export type XAmzTargetUpdateRuleGroup =
  | (typeof XAmzTargetUpdateRuleGroup)[keyof typeof XAmzTargetUpdateRuleGroup]
  | (string & {});

export const xAmzTargetUpdateRuleGroupSchema: EnumSchema<XAmzTargetUpdateRuleGroup> =
  s.enumOf<XAmzTargetUpdateRuleGroup>(XAmzTargetUpdateRuleGroup);
