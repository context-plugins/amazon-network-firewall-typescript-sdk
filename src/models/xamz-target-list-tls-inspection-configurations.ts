import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTlsInspectionConfigurations = {
  NetworkFirewall20201112ListTlsInspectionConfigurations:
    "NetworkFirewall_20201112.ListTLSInspectionConfigurations",
} as const;
export type XAmzTargetListTlsInspectionConfigurations =
  | (typeof XAmzTargetListTlsInspectionConfigurations)[keyof typeof XAmzTargetListTlsInspectionConfigurations]
  | (string & {});

export const xAmzTargetListTlsInspectionConfigurationsSchema: EnumSchema<XAmzTargetListTlsInspectionConfigurations> =
  s.enumOf<XAmzTargetListTlsInspectionConfigurations>(XAmzTargetListTlsInspectionConfigurations);
