import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateFirewallDeleteProtection = {
  NetworkFirewall20201112UpdateFirewallDeleteProtection:
    "NetworkFirewall_20201112.UpdateFirewallDeleteProtection",
} as const;
export type XAmzTargetUpdateFirewallDeleteProtection =
  | (typeof XAmzTargetUpdateFirewallDeleteProtection)[keyof typeof XAmzTargetUpdateFirewallDeleteProtection]
  | (string & {});

export const xAmzTargetUpdateFirewallDeleteProtectionSchema: EnumSchema<XAmzTargetUpdateFirewallDeleteProtection> =
  s.enumOf<XAmzTargetUpdateFirewallDeleteProtection>(XAmzTargetUpdateFirewallDeleteProtection);
