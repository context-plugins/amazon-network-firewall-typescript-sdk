import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsNetworkFirewallProxyApi = {
  NetworkFirewall20201112CreateProxy: "NetworkFirewall_20201112.CreateProxy",
} as const;
export type XAmzTargetAwsNetworkFirewallProxyApi =
  | (typeof XAmzTargetAwsNetworkFirewallProxyApi)[keyof typeof XAmzTargetAwsNetworkFirewallProxyApi]
  | (string & {});

export const xAmzTargetAwsNetworkFirewallProxyApiSchema: EnumSchema<XAmzTargetAwsNetworkFirewallProxyApi> =
  s.enumOf<XAmzTargetAwsNetworkFirewallProxyApi>(XAmzTargetAwsNetworkFirewallProxyApi);
