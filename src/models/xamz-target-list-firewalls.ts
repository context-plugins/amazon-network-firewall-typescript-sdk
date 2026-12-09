import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFirewalls = {
  NetworkFirewall20201112ListFirewalls: "NetworkFirewall_20201112.ListFirewalls",
} as const;
export type XAmzTargetListFirewalls =
  | (typeof XAmzTargetListFirewalls)[keyof typeof XAmzTargetListFirewalls]
  | (string & {});

export const xAmzTargetListFirewallsSchema: EnumSchema<XAmzTargetListFirewalls> =
  s.enumOf<XAmzTargetListFirewalls>(XAmzTargetListFirewalls);
