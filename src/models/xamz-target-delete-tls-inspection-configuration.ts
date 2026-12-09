import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteTlsInspectionConfiguration = {
  NetworkFirewall20201112DeleteTlsInspectionConfiguration:
    "NetworkFirewall_20201112.DeleteTLSInspectionConfiguration",
} as const;
export type XAmzTargetDeleteTlsInspectionConfiguration =
  | (typeof XAmzTargetDeleteTlsInspectionConfiguration)[keyof typeof XAmzTargetDeleteTlsInspectionConfiguration]
  | (string & {});

export const xAmzTargetDeleteTlsInspectionConfigurationSchema: EnumSchema<XAmzTargetDeleteTlsInspectionConfiguration> =
  s.enumOf<XAmzTargetDeleteTlsInspectionConfiguration>(XAmzTargetDeleteTlsInspectionConfiguration);
