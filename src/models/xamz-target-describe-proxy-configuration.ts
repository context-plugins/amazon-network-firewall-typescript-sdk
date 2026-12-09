import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeProxyConfiguration = {
  NetworkFirewall20201112DescribeProxyConfiguration: "NetworkFirewall_20201112.DescribeProxyConfiguration",
} as const;
export type XAmzTargetDescribeProxyConfiguration =
  | (typeof XAmzTargetDescribeProxyConfiguration)[keyof typeof XAmzTargetDescribeProxyConfiguration]
  | (string & {});

export const xAmzTargetDescribeProxyConfigurationSchema: EnumSchema<XAmzTargetDescribeProxyConfiguration> =
  s.enumOf<XAmzTargetDescribeProxyConfiguration>(XAmzTargetDescribeProxyConfiguration);
