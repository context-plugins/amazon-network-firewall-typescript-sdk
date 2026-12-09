import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Action to take. */
export const ActionAwsNetworkFirewallProxyRuleApi = {
  Allow: "ALLOW",
  Deny: "DENY",
  Alert: "ALERT",
} as const;
export type ActionAwsNetworkFirewallProxyRuleApi =
  | (typeof ActionAwsNetworkFirewallProxyRuleApi)[keyof typeof ActionAwsNetworkFirewallProxyRuleApi]
  | (string & {});

export const actionAwsNetworkFirewallProxyRuleApiSchema: EnumSchema<ActionAwsNetworkFirewallProxyRuleApi> =
  s.enumOf<ActionAwsNetworkFirewallProxyRuleApi>(ActionAwsNetworkFirewallProxyRuleApi);
