import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateFirewallPolicyV2 = {
  NetworkFirewall20201112UpdateFirewallPolicyV2: "NetworkFirewall_20201112.UpdateFirewallPolicyV2",
} as const;
export type XAmzTargetUpdateFirewallPolicyV2 =
  | (typeof XAmzTargetUpdateFirewallPolicyV2)[keyof typeof XAmzTargetUpdateFirewallPolicyV2]
  | (string & {});

export const xAmzTargetUpdateFirewallPolicyV2Schema: EnumSchema<XAmzTargetUpdateFirewallPolicyV2> =
  s.enumOf<XAmzTargetUpdateFirewallPolicyV2>(XAmzTargetUpdateFirewallPolicyV2);
