import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFirewallPolicies = {
  NetworkFirewall20201112ListFirewallPolicies: "NetworkFirewall_20201112.ListFirewallPolicies",
} as const;
export type XAmzTargetListFirewallPolicies =
  | (typeof XAmzTargetListFirewallPolicies)[keyof typeof XAmzTargetListFirewallPolicies]
  | (string & {});

export const xAmzTargetListFirewallPoliciesSchema: EnumSchema<XAmzTargetListFirewallPolicies> =
  s.enumOf<XAmzTargetListFirewallPolicies>(XAmzTargetListFirewallPolicies);
