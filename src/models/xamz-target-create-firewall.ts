import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateFirewall = {
  NetworkFirewall20201112CreateFirewall: "NetworkFirewall_20201112.CreateFirewall",
} as const;
export type XAmzTargetCreateFirewall =
  | (typeof XAmzTargetCreateFirewall)[keyof typeof XAmzTargetCreateFirewall]
  | (string & {});

export const xAmzTargetCreateFirewallSchema: EnumSchema<XAmzTargetCreateFirewall> =
  s.enumOf<XAmzTargetCreateFirewall>(XAmzTargetCreateFirewall);
