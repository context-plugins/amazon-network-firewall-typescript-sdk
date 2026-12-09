import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRuleGroupMetadata = {
  NetworkFirewall20201112DescribeRuleGroupMetadata: "NetworkFirewall_20201112.DescribeRuleGroupMetadata",
} as const;
export type XAmzTargetDescribeRuleGroupMetadata =
  | (typeof XAmzTargetDescribeRuleGroupMetadata)[keyof typeof XAmzTargetDescribeRuleGroupMetadata]
  | (string & {});

export const xAmzTargetDescribeRuleGroupMetadataSchema: EnumSchema<XAmzTargetDescribeRuleGroupMetadata> =
  s.enumOf<XAmzTargetDescribeRuleGroupMetadata>(XAmzTargetDescribeRuleGroupMetadata);
