import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteProxyConfiguration = {
  NetworkFirewall20201112DeleteProxyConfiguration: "NetworkFirewall_20201112.DeleteProxyConfiguration",
} as const;
export type XAmzTargetDeleteProxyConfiguration =
  | (typeof XAmzTargetDeleteProxyConfiguration)[keyof typeof XAmzTargetDeleteProxyConfiguration]
  | (string & {});

export const xAmzTargetDeleteProxyConfigurationSchema: EnumSchema<XAmzTargetDeleteProxyConfiguration> =
  s.enumOf<XAmzTargetDeleteProxyConfiguration>(XAmzTargetDeleteProxyConfiguration);
