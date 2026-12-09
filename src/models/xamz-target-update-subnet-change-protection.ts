import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateSubnetChangeProtection = {
  NetworkFirewall20201112UpdateSubnetChangeProtection:
    "NetworkFirewall_20201112.UpdateSubnetChangeProtection",
} as const;
export type XAmzTargetUpdateSubnetChangeProtection =
  | (typeof XAmzTargetUpdateSubnetChangeProtection)[keyof typeof XAmzTargetUpdateSubnetChangeProtection]
  | (string & {});

export const xAmzTargetUpdateSubnetChangeProtectionSchema: EnumSchema<XAmzTargetUpdateSubnetChangeProtection> =
  s.enumOf<XAmzTargetUpdateSubnetChangeProtection>(XAmzTargetUpdateSubnetChangeProtection);
