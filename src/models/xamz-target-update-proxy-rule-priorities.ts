import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateProxyRulePriorities = {
  NetworkFirewall20201112UpdateProxyRulePriorities: "NetworkFirewall_20201112.UpdateProxyRulePriorities",
} as const;
export type XAmzTargetUpdateProxyRulePriorities =
  | (typeof XAmzTargetUpdateProxyRulePriorities)[keyof typeof XAmzTargetUpdateProxyRulePriorities]
  | (string & {});

export const xAmzTargetUpdateProxyRulePrioritiesSchema: EnumSchema<XAmzTargetUpdateProxyRulePriorities> =
  s.enumOf<XAmzTargetUpdateProxyRulePriorities>(XAmzTargetUpdateProxyRulePriorities);
