import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRuleGroupSummary = {
  NetworkFirewall20201112DescribeRuleGroupSummary: "NetworkFirewall_20201112.DescribeRuleGroupSummary",
} as const;
export type XAmzTargetDescribeRuleGroupSummary =
  | (typeof XAmzTargetDescribeRuleGroupSummary)[keyof typeof XAmzTargetDescribeRuleGroupSummary]
  | (string & {});

export const xAmzTargetDescribeRuleGroupSummarySchema: EnumSchema<XAmzTargetDescribeRuleGroupSummary> =
  s.enumOf<XAmzTargetDescribeRuleGroupSummary>(XAmzTargetDescribeRuleGroupSummary);
