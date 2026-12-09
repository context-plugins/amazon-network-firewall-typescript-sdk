import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRuleGroup = {
  NetworkFirewall20201112DescribeRuleGroup: "NetworkFirewall_20201112.DescribeRuleGroup",
} as const;
export type XAmzTargetDescribeRuleGroup =
  | (typeof XAmzTargetDescribeRuleGroup)[keyof typeof XAmzTargetDescribeRuleGroup]
  | (string & {});

export const xAmzTargetDescribeRuleGroupSchema: EnumSchema<XAmzTargetDescribeRuleGroup> =
  s.enumOf<XAmzTargetDescribeRuleGroup>(XAmzTargetDescribeRuleGroup);
