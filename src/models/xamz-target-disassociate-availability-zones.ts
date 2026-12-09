import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateAvailabilityZones = {
  NetworkFirewall20201112DisassociateAvailabilityZones:
    "NetworkFirewall_20201112.DisassociateAvailabilityZones",
} as const;
export type XAmzTargetDisassociateAvailabilityZones =
  | (typeof XAmzTargetDisassociateAvailabilityZones)[keyof typeof XAmzTargetDisassociateAvailabilityZones]
  | (string & {});

export const xAmzTargetDisassociateAvailabilityZonesSchema: EnumSchema<XAmzTargetDisassociateAvailabilityZones> =
  s.enumOf<XAmzTargetDisassociateAvailabilityZones>(XAmzTargetDisassociateAvailabilityZones);
