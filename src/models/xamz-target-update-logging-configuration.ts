import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateLoggingConfiguration = {
  NetworkFirewall20201112UpdateLoggingConfiguration: "NetworkFirewall_20201112.UpdateLoggingConfiguration",
} as const;
export type XAmzTargetUpdateLoggingConfiguration =
  | (typeof XAmzTargetUpdateLoggingConfiguration)[keyof typeof XAmzTargetUpdateLoggingConfiguration]
  | (string & {});

export const xAmzTargetUpdateLoggingConfigurationSchema: EnumSchema<XAmzTargetUpdateLoggingConfiguration> =
  s.enumOf<XAmzTargetUpdateLoggingConfiguration>(XAmzTargetUpdateLoggingConfiguration);
