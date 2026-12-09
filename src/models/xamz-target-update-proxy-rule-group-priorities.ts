import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateProxyRuleGroupPriorities = {
  NetworkFirewall20201112UpdateProxyRuleGroupPriorities:
    "NetworkFirewall_20201112.UpdateProxyRuleGroupPriorities",
} as const;
export type XAmzTargetUpdateProxyRuleGroupPriorities =
  | (typeof XAmzTargetUpdateProxyRuleGroupPriorities)[keyof typeof XAmzTargetUpdateProxyRuleGroupPriorities]
  | (string & {});

export const xAmzTargetUpdateProxyRuleGroupPrioritiesSchema: EnumSchema<XAmzTargetUpdateProxyRuleGroupPriorities> =
  s.enumOf<XAmzTargetUpdateProxyRuleGroupPriorities>(XAmzTargetUpdateProxyRuleGroupPriorities);
