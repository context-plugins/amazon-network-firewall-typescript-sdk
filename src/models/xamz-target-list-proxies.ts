import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListProxies = {
  NetworkFirewall20201112ListProxies: "NetworkFirewall_20201112.ListProxies",
} as const;
export type XAmzTargetListProxies =
  | (typeof XAmzTargetListProxies)[keyof typeof XAmzTargetListProxies]
  | (string & {});

export const xAmzTargetListProxiesSchema: EnumSchema<XAmzTargetListProxies> =
  s.enumOf<XAmzTargetListProxies>(XAmzTargetListProxies);
