import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDetachRuleGroupsFromProxyConfiguration = {
  NetworkFirewall20201112DetachRuleGroupsFromProxyConfiguration:
    "NetworkFirewall_20201112.DetachRuleGroupsFromProxyConfiguration",
} as const;
export type XAmzTargetDetachRuleGroupsFromProxyConfiguration =
  | (typeof XAmzTargetDetachRuleGroupsFromProxyConfiguration)[keyof typeof XAmzTargetDetachRuleGroupsFromProxyConfiguration]
  | (string & {});

export const xAmzTargetDetachRuleGroupsFromProxyConfigurationSchema: EnumSchema<XAmzTargetDetachRuleGroupsFromProxyConfiguration> =
  s.enumOf<XAmzTargetDetachRuleGroupsFromProxyConfiguration>(
    XAmzTargetDetachRuleGroupsFromProxyConfiguration,
  );
