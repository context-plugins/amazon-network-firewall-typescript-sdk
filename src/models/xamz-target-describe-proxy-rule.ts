import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeProxyRule = {
  NetworkFirewall20201112DescribeProxyRule: "NetworkFirewall_20201112.DescribeProxyRule",
} as const;
export type XAmzTargetDescribeProxyRule =
  | (typeof XAmzTargetDescribeProxyRule)[keyof typeof XAmzTargetDescribeProxyRule]
  | (string & {});

export const xAmzTargetDescribeProxyRuleSchema: EnumSchema<XAmzTargetDescribeProxyRule> =
  s.enumOf<XAmzTargetDescribeProxyRule>(XAmzTargetDescribeProxyRule);
