import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListProxyConfigurations = {
  NetworkFirewall20201112ListProxyConfigurations: "NetworkFirewall_20201112.ListProxyConfigurations",
} as const;
export type XAmzTargetListProxyConfigurations =
  | (typeof XAmzTargetListProxyConfigurations)[keyof typeof XAmzTargetListProxyConfigurations]
  | (string & {});

export const xAmzTargetListProxyConfigurationsSchema: EnumSchema<XAmzTargetListProxyConfigurations> =
  s.enumOf<XAmzTargetListProxyConfigurations>(XAmzTargetListProxyConfigurations);
