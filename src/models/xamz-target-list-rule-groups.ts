import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRuleGroups = {
  NetworkFirewall20201112ListRuleGroups: "NetworkFirewall_20201112.ListRuleGroups",
} as const;
export type XAmzTargetListRuleGroups =
  | (typeof XAmzTargetListRuleGroups)[keyof typeof XAmzTargetListRuleGroups]
  | (string & {});

export const xAmzTargetListRuleGroupsSchema: EnumSchema<XAmzTargetListRuleGroups> =
  s.enumOf<XAmzTargetListRuleGroups>(XAmzTargetListRuleGroups);
