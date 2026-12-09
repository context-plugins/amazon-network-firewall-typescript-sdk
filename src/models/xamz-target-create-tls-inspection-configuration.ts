import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateTlsInspectionConfiguration = {
  NetworkFirewall20201112CreateTlsInspectionConfiguration:
    "NetworkFirewall_20201112.CreateTLSInspectionConfiguration",
} as const;
export type XAmzTargetCreateTlsInspectionConfiguration =
  | (typeof XAmzTargetCreateTlsInspectionConfiguration)[keyof typeof XAmzTargetCreateTlsInspectionConfiguration]
  | (string & {});

export const xAmzTargetCreateTlsInspectionConfigurationSchema: EnumSchema<XAmzTargetCreateTlsInspectionConfiguration> =
  s.enumOf<XAmzTargetCreateTlsInspectionConfiguration>(XAmzTargetCreateTlsInspectionConfiguration);
