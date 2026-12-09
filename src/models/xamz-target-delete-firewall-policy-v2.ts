import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteFirewallPolicyV2 = {
  NetworkFirewall20201112DeleteFirewallPolicyV2: "NetworkFirewall_20201112.DeleteFirewallPolicyV2",
} as const;
export type XAmzTargetDeleteFirewallPolicyV2 =
  | (typeof XAmzTargetDeleteFirewallPolicyV2)[keyof typeof XAmzTargetDeleteFirewallPolicyV2]
  | (string & {});

export const xAmzTargetDeleteFirewallPolicyV2Schema: EnumSchema<XAmzTargetDeleteFirewallPolicyV2> =
  s.enumOf<XAmzTargetDeleteFirewallPolicyV2>(XAmzTargetDeleteFirewallPolicyV2);
