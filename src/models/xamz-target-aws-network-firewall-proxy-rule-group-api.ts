import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsNetworkFirewallProxyRuleGroupApi = {
  NetworkFirewall20201112CreateProxyRuleGroup: "NetworkFirewall_20201112.CreateProxyRuleGroup",
} as const;
export type XAmzTargetAwsNetworkFirewallProxyRuleGroupApi =
  | (typeof XAmzTargetAwsNetworkFirewallProxyRuleGroupApi)[keyof typeof XAmzTargetAwsNetworkFirewallProxyRuleGroupApi]
  | (string & {});

export const xAmzTargetAwsNetworkFirewallProxyRuleGroupApiSchema: EnumSchema<XAmzTargetAwsNetworkFirewallProxyRuleGroupApi> =
  s.enumOf<XAmzTargetAwsNetworkFirewallProxyRuleGroupApi>(XAmzTargetAwsNetworkFirewallProxyRuleGroupApi);
