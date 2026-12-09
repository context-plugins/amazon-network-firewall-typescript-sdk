import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateFirewallPolicy = {
  NetworkFirewall20201112CreateFirewallPolicy: "NetworkFirewall_20201112.CreateFirewallPolicy",
} as const;
export type XAmzTargetCreateFirewallPolicy =
  | (typeof XAmzTargetCreateFirewallPolicy)[keyof typeof XAmzTargetCreateFirewallPolicy]
  | (string & {});

export const xAmzTargetCreateFirewallPolicySchema: EnumSchema<XAmzTargetCreateFirewallPolicy> =
  s.enumOf<XAmzTargetCreateFirewallPolicy>(XAmzTargetCreateFirewallPolicy);
