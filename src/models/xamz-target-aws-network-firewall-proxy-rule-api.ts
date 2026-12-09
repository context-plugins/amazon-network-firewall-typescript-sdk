import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsNetworkFirewallProxyRuleApi = {
  NetworkFirewall20201112CreateProxyRules: "NetworkFirewall_20201112.CreateProxyRules",
} as const;
export type XAmzTargetAwsNetworkFirewallProxyRuleApi =
  | (typeof XAmzTargetAwsNetworkFirewallProxyRuleApi)[keyof typeof XAmzTargetAwsNetworkFirewallProxyRuleApi]
  | (string & {});

export const xAmzTargetAwsNetworkFirewallProxyRuleApiSchema: EnumSchema<XAmzTargetAwsNetworkFirewallProxyRuleApi> =
  s.enumOf<XAmzTargetAwsNetworkFirewallProxyRuleApi>(XAmzTargetAwsNetworkFirewallProxyRuleApi);
