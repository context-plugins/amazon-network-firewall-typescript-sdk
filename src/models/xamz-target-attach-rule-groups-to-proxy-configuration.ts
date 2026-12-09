import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAttachRuleGroupsToProxyConfiguration = {
  NetworkFirewall20201112AttachRuleGroupsToProxyConfiguration:
    "NetworkFirewall_20201112.AttachRuleGroupsToProxyConfiguration",
} as const;
export type XAmzTargetAttachRuleGroupsToProxyConfiguration =
  | (typeof XAmzTargetAttachRuleGroupsToProxyConfiguration)[keyof typeof XAmzTargetAttachRuleGroupsToProxyConfiguration]
  | (string & {});

export const xAmzTargetAttachRuleGroupsToProxyConfigurationSchema: EnumSchema<XAmzTargetAttachRuleGroupsToProxyConfiguration> =
  s.enumOf<XAmzTargetAttachRuleGroupsToProxyConfiguration>(XAmzTargetAttachRuleGroupsToProxyConfiguration);
