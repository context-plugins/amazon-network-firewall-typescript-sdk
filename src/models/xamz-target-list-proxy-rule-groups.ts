import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListProxyRuleGroups = {
  NetworkFirewall20201112ListProxyRuleGroups: "NetworkFirewall_20201112.ListProxyRuleGroups",
} as const;
export type XAmzTargetListProxyRuleGroups =
  | (typeof XAmzTargetListProxyRuleGroups)[keyof typeof XAmzTargetListProxyRuleGroups]
  | (string & {});

export const xAmzTargetListProxyRuleGroupsSchema: EnumSchema<XAmzTargetListProxyRuleGroups> =
  s.enumOf<XAmzTargetListProxyRuleGroups>(XAmzTargetListProxyRuleGroups);
