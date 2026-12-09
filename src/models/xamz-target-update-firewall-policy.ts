import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateFirewallPolicy = {
  NetworkFirewall20201112UpdateFirewallPolicy: "NetworkFirewall_20201112.UpdateFirewallPolicy",
} as const;
export type XAmzTargetUpdateFirewallPolicy =
  | (typeof XAmzTargetUpdateFirewallPolicy)[keyof typeof XAmzTargetUpdateFirewallPolicy]
  | (string & {});

export const xAmzTargetUpdateFirewallPolicySchema: EnumSchema<XAmzTargetUpdateFirewallPolicy> =
  s.enumOf<XAmzTargetUpdateFirewallPolicy>(XAmzTargetUpdateFirewallPolicy);
