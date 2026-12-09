import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteFirewallPolicy = {
  NetworkFirewall20201112DeleteFirewallPolicy: "NetworkFirewall_20201112.DeleteFirewallPolicy",
} as const;
export type XAmzTargetDeleteFirewallPolicy =
  | (typeof XAmzTargetDeleteFirewallPolicy)[keyof typeof XAmzTargetDeleteFirewallPolicy]
  | (string & {});

export const xAmzTargetDeleteFirewallPolicySchema: EnumSchema<XAmzTargetDeleteFirewallPolicy> =
  s.enumOf<XAmzTargetDeleteFirewallPolicy>(XAmzTargetDeleteFirewallPolicy);
