import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsNetworkFirewallProxyConfigurationApi = {
  NetworkFirewall20201112CreateProxyConfiguration: "NetworkFirewall_20201112.CreateProxyConfiguration",
} as const;
export type XAmzTargetAwsNetworkFirewallProxyConfigurationApi =
  | (typeof XAmzTargetAwsNetworkFirewallProxyConfigurationApi)[keyof typeof XAmzTargetAwsNetworkFirewallProxyConfigurationApi]
  | (string & {});

export const xAmzTargetAwsNetworkFirewallProxyConfigurationApiSchema: EnumSchema<XAmzTargetAwsNetworkFirewallProxyConfigurationApi> =
  s.enumOf<XAmzTargetAwsNetworkFirewallProxyConfigurationApi>(
    XAmzTargetAwsNetworkFirewallProxyConfigurationApi,
  );
