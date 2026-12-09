import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteProxyRules = {
  NetworkFirewall20201112DeleteProxyRules: "NetworkFirewall_20201112.DeleteProxyRules",
} as const;
export type XAmzTargetDeleteProxyRules =
  | (typeof XAmzTargetDeleteProxyRules)[keyof typeof XAmzTargetDeleteProxyRules]
  | (string & {});

export const xAmzTargetDeleteProxyRulesSchema: EnumSchema<XAmzTargetDeleteProxyRules> =
  s.enumOf<XAmzTargetDeleteProxyRules>(XAmzTargetDeleteProxyRules);
