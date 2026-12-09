import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateFirewallPolicyChangeProtection = {
  NetworkFirewall20201112UpdateFirewallPolicyChangeProtection:
    "NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection",
} as const;
export type XAmzTargetUpdateFirewallPolicyChangeProtection =
  | (typeof XAmzTargetUpdateFirewallPolicyChangeProtection)[keyof typeof XAmzTargetUpdateFirewallPolicyChangeProtection]
  | (string & {});

export const xAmzTargetUpdateFirewallPolicyChangeProtectionSchema: EnumSchema<XAmzTargetUpdateFirewallPolicyChangeProtection> =
  s.enumOf<XAmzTargetUpdateFirewallPolicyChangeProtection>(XAmzTargetUpdateFirewallPolicyChangeProtection);
