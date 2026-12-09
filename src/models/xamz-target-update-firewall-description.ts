import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateFirewallDescription = {
  NetworkFirewall20201112UpdateFirewallDescription: "NetworkFirewall_20201112.UpdateFirewallDescription",
} as const;
export type XAmzTargetUpdateFirewallDescription =
  | (typeof XAmzTargetUpdateFirewallDescription)[keyof typeof XAmzTargetUpdateFirewallDescription]
  | (string & {});

export const xAmzTargetUpdateFirewallDescriptionSchema: EnumSchema<XAmzTargetUpdateFirewallDescription> =
  s.enumOf<XAmzTargetUpdateFirewallDescription>(XAmzTargetUpdateFirewallDescription);
