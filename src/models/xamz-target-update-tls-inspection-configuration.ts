import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateTlsInspectionConfiguration = {
  NetworkFirewall20201112UpdateTlsInspectionConfiguration:
    "NetworkFirewall_20201112.UpdateTLSInspectionConfiguration",
} as const;
export type XAmzTargetUpdateTlsInspectionConfiguration =
  | (typeof XAmzTargetUpdateTlsInspectionConfiguration)[keyof typeof XAmzTargetUpdateTlsInspectionConfiguration]
  | (string & {});

export const xAmzTargetUpdateTlsInspectionConfigurationSchema: EnumSchema<XAmzTargetUpdateTlsInspectionConfiguration> =
  s.enumOf<XAmzTargetUpdateTlsInspectionConfiguration>(XAmzTargetUpdateTlsInspectionConfiguration);
