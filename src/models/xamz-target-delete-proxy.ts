import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteProxy = {
  NetworkFirewall20201112DeleteProxy: "NetworkFirewall_20201112.DeleteProxy",
} as const;
export type XAmzTargetDeleteProxy =
  | (typeof XAmzTargetDeleteProxy)[keyof typeof XAmzTargetDeleteProxy]
  | (string & {});

export const xAmzTargetDeleteProxySchema: EnumSchema<XAmzTargetDeleteProxy> =
  s.enumOf<XAmzTargetDeleteProxy>(XAmzTargetDeleteProxy);
