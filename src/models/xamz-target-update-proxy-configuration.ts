import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateProxyConfiguration = {
  NetworkFirewall20201112UpdateProxyConfiguration: "NetworkFirewall_20201112.UpdateProxyConfiguration",
} as const;
export type XAmzTargetUpdateProxyConfiguration =
  | (typeof XAmzTargetUpdateProxyConfiguration)[keyof typeof XAmzTargetUpdateProxyConfiguration]
  | (string & {});

export const xAmzTargetUpdateProxyConfigurationSchema: EnumSchema<XAmzTargetUpdateProxyConfiguration> =
  s.enumOf<XAmzTargetUpdateProxyConfiguration>(XAmzTargetUpdateProxyConfiguration);
