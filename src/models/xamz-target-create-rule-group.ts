import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateRuleGroup = {
  NetworkFirewall20201112CreateRuleGroup: "NetworkFirewall_20201112.CreateRuleGroup",
} as const;
export type XAmzTargetCreateRuleGroup =
  | (typeof XAmzTargetCreateRuleGroup)[keyof typeof XAmzTargetCreateRuleGroup]
  | (string & {});

export const xAmzTargetCreateRuleGroupSchema: EnumSchema<XAmzTargetCreateRuleGroup> =
  s.enumOf<XAmzTargetCreateRuleGroup>(XAmzTargetCreateRuleGroup);
