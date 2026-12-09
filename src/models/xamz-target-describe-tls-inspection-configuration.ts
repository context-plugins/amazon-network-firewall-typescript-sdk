import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTlsInspectionConfiguration = {
  NetworkFirewall20201112DescribeTlsInspectionConfiguration:
    "NetworkFirewall_20201112.DescribeTLSInspectionConfiguration",
} as const;
export type XAmzTargetDescribeTlsInspectionConfiguration =
  | (typeof XAmzTargetDescribeTlsInspectionConfiguration)[keyof typeof XAmzTargetDescribeTlsInspectionConfiguration]
  | (string & {});

export const xAmzTargetDescribeTlsInspectionConfigurationSchema: EnumSchema<XAmzTargetDescribeTlsInspectionConfiguration> =
  s.enumOf<XAmzTargetDescribeTlsInspectionConfiguration>(XAmzTargetDescribeTlsInspectionConfiguration);
