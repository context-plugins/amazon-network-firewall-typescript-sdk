import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFirewallPolicyV2 = {
  NetworkFirewall20201112DescribeFirewallPolicyV2: "NetworkFirewall_20201112.DescribeFirewallPolicyV2",
} as const;
export type XAmzTargetDescribeFirewallPolicyV2 =
  | (typeof XAmzTargetDescribeFirewallPolicyV2)[keyof typeof XAmzTargetDescribeFirewallPolicyV2]
  | (string & {});

export const xAmzTargetDescribeFirewallPolicyV2Schema: EnumSchema<XAmzTargetDescribeFirewallPolicyV2> =
  s.enumOf<XAmzTargetDescribeFirewallPolicyV2>(XAmzTargetDescribeFirewallPolicyV2);
