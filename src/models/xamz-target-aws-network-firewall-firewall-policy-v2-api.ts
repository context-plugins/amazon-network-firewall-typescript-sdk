import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsNetworkFirewallFirewallPolicyV2Api = {
  NetworkFirewall20201112CreateFirewallPolicyV2: "NetworkFirewall_20201112.CreateFirewallPolicyV2",
} as const;
export type XAmzTargetAwsNetworkFirewallFirewallPolicyV2Api =
  | (typeof XAmzTargetAwsNetworkFirewallFirewallPolicyV2Api)[keyof typeof XAmzTargetAwsNetworkFirewallFirewallPolicyV2Api]
  | (string & {});

export const xAmzTargetAwsNetworkFirewallFirewallPolicyV2ApiSchema: EnumSchema<XAmzTargetAwsNetworkFirewallFirewallPolicyV2Api> =
  s.enumOf<XAmzTargetAwsNetworkFirewallFirewallPolicyV2Api>(XAmzTargetAwsNetworkFirewallFirewallPolicyV2Api);
