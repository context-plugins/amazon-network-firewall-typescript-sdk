import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFirewallPoliciesV2 = {
  NetworkFirewall20201112ListFirewallPoliciesV2: "NetworkFirewall_20201112.ListFirewallPoliciesV2",
} as const;
export type XAmzTargetListFirewallPoliciesV2 =
  | (typeof XAmzTargetListFirewallPoliciesV2)[keyof typeof XAmzTargetListFirewallPoliciesV2]
  | (string & {});

export const xAmzTargetListFirewallPoliciesV2Schema: EnumSchema<XAmzTargetListFirewallPoliciesV2> =
  s.enumOf<XAmzTargetListFirewallPoliciesV2>(XAmzTargetListFirewallPoliciesV2);
