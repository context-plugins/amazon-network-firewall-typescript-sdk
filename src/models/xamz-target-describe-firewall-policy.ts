import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFirewallPolicy = {
  NetworkFirewall20201112DescribeFirewallPolicy: "NetworkFirewall_20201112.DescribeFirewallPolicy",
} as const;
export type XAmzTargetDescribeFirewallPolicy =
  | (typeof XAmzTargetDescribeFirewallPolicy)[keyof typeof XAmzTargetDescribeFirewallPolicy]
  | (string & {});

export const xAmzTargetDescribeFirewallPolicySchema: EnumSchema<XAmzTargetDescribeFirewallPolicy> =
  s.enumOf<XAmzTargetDescribeFirewallPolicy>(XAmzTargetDescribeFirewallPolicy);
