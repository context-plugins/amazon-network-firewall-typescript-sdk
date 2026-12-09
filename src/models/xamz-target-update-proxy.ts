import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateProxy = {
  NetworkFirewall20201112UpdateProxy: "NetworkFirewall_20201112.UpdateProxy",
} as const;
export type XAmzTargetUpdateProxy =
  | (typeof XAmzTargetUpdateProxy)[keyof typeof XAmzTargetUpdateProxy]
  | (string & {});

export const xAmzTargetUpdateProxySchema: EnumSchema<XAmzTargetUpdateProxy> =
  s.enumOf<XAmzTargetUpdateProxy>(XAmzTargetUpdateProxy);
