import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeLoggingConfiguration = {
  NetworkFirewall20201112DescribeLoggingConfiguration:
    "NetworkFirewall_20201112.DescribeLoggingConfiguration",
} as const;
export type XAmzTargetDescribeLoggingConfiguration =
  | (typeof XAmzTargetDescribeLoggingConfiguration)[keyof typeof XAmzTargetDescribeLoggingConfiguration]
  | (string & {});

export const xAmzTargetDescribeLoggingConfigurationSchema: EnumSchema<XAmzTargetDescribeLoggingConfiguration> =
  s.enumOf<XAmzTargetDescribeLoggingConfiguration>(XAmzTargetDescribeLoggingConfiguration);
