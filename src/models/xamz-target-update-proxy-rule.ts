import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateProxyRule = {
  NetworkFirewall20201112UpdateProxyRule: "NetworkFirewall_20201112.UpdateProxyRule",
} as const;
export type XAmzTargetUpdateProxyRule =
  | (typeof XAmzTargetUpdateProxyRule)[keyof typeof XAmzTargetUpdateProxyRule]
  | (string & {});

export const xAmzTargetUpdateProxyRuleSchema: EnumSchema<XAmzTargetUpdateProxyRule> =
  s.enumOf<XAmzTargetUpdateProxyRule>(XAmzTargetUpdateProxyRule);
