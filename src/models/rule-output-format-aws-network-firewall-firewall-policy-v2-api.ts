import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The format in which to return the rules of any firewall engine rule groups that are embedded in
 * the policy. Specify FIREWALL_RULES for structured FirewallRule objects or RULES_STRING for a
 * Suricata-compatible firewall-mode rule string. If you don't specify a format, Network Firewall
 * returns each embedded rule group in the format you provided it in. Referenced rule groups aren't
 * affected.
 */
export const RuleOutputFormatAwsNetworkFirewallFirewallPolicyV2Api = {
  FirewallRules: "FIREWALL_RULES",
  RulesString: "RULES_STRING",
} as const;
export type RuleOutputFormatAwsNetworkFirewallFirewallPolicyV2Api =
  | (typeof RuleOutputFormatAwsNetworkFirewallFirewallPolicyV2Api)[keyof typeof RuleOutputFormatAwsNetworkFirewallFirewallPolicyV2Api]
  | (string & {});

export const ruleOutputFormatAwsNetworkFirewallFirewallPolicyV2ApiSchema: EnumSchema<RuleOutputFormatAwsNetworkFirewallFirewallPolicyV2Api> =
  s.enumOf<RuleOutputFormatAwsNetworkFirewallFirewallPolicyV2Api>(
    RuleOutputFormatAwsNetworkFirewallFirewallPolicyV2Api,
  );
