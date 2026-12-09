import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateAvailabilityZoneChangeProtection = {
  NetworkFirewall20201112UpdateAvailabilityZoneChangeProtection:
    "NetworkFirewall_20201112.UpdateAvailabilityZoneChangeProtection",
} as const;
export type XAmzTargetUpdateAvailabilityZoneChangeProtection =
  | (typeof XAmzTargetUpdateAvailabilityZoneChangeProtection)[keyof typeof XAmzTargetUpdateAvailabilityZoneChangeProtection]
  | (string & {});

export const xAmzTargetUpdateAvailabilityZoneChangeProtectionSchema: EnumSchema<XAmzTargetUpdateAvailabilityZoneChangeProtection> =
  s.enumOf<XAmzTargetUpdateAvailabilityZoneChangeProtection>(
    XAmzTargetUpdateAvailabilityZoneChangeProtection,
  );
