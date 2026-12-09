import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteFirewall = {
  NetworkFirewall20201112DeleteFirewall: "NetworkFirewall_20201112.DeleteFirewall",
} as const;
export type XAmzTargetDeleteFirewall =
  | (typeof XAmzTargetDeleteFirewall)[keyof typeof XAmzTargetDeleteFirewall]
  | (string & {});

export const xAmzTargetDeleteFirewallSchema: EnumSchema<XAmzTargetDeleteFirewall> =
  s.enumOf<XAmzTargetDeleteFirewall>(XAmzTargetDeleteFirewall);
