import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeProxyRuleGroup = {
  NetworkFirewall20201112DescribeProxyRuleGroup: "NetworkFirewall_20201112.DescribeProxyRuleGroup",
} as const;
export type XAmzTargetDescribeProxyRuleGroup =
  | (typeof XAmzTargetDescribeProxyRuleGroup)[keyof typeof XAmzTargetDescribeProxyRuleGroup]
  | (string & {});

export const xAmzTargetDescribeProxyRuleGroupSchema: EnumSchema<XAmzTargetDescribeProxyRuleGroup> =
  s.enumOf<XAmzTargetDescribeProxyRuleGroup>(XAmzTargetDescribeProxyRuleGroup);
