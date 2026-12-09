import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteProxyRuleGroup = {
  NetworkFirewall20201112DeleteProxyRuleGroup: "NetworkFirewall_20201112.DeleteProxyRuleGroup",
} as const;
export type XAmzTargetDeleteProxyRuleGroup =
  | (typeof XAmzTargetDeleteProxyRuleGroup)[keyof typeof XAmzTargetDeleteProxyRuleGroup]
  | (string & {});

export const xAmzTargetDeleteProxyRuleGroupSchema: EnumSchema<XAmzTargetDeleteProxyRuleGroup> =
  s.enumOf<XAmzTargetDeleteProxyRuleGroup>(XAmzTargetDeleteProxyRuleGroup);
