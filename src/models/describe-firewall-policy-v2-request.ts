import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ruleOutputFormatAwsNetworkFirewallFirewallPolicyV2ApiSchema,
  type RuleOutputFormatAwsNetworkFirewallFirewallPolicyV2Api,
} from "./rule-output-format-aws-network-firewall-firewall-policy-v2-api.js";

export type DescribeFirewallPolicyV2Request = {
  /**
   * The Amazon Resource Name (ARN) of the Next Generation policy. You must specify the ARN or the
   * name, and you can specify both.
   */
  firewallPolicyV2Arn?: string;
  /**
   * The descriptive name of the Next Generation policy. You can't change the name of a firewall
   * policy after you create it. You must specify the ARN or the name, and you can specify both.
   */
  firewallPolicyV2Name?: string;
  /**
   * The format in which to return the rules of any firewall engine rule groups that are embedded in
   * the policy. Specify FIREWALL_RULES for structured FirewallRule objects or RULES_STRING for a
   * Suricata-compatible firewall-mode rule string. If you don't specify a format, Network Firewall
   * returns each embedded rule group in the format you provided it in. Referenced rule groups
   * aren't affected.
   */
  ruleOutputFormat?: RuleOutputFormatAwsNetworkFirewallFirewallPolicyV2Api;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFirewallPolicyV2RequestSchema: Schema<DescribeFirewallPolicyV2Request> =
  s.object<DescribeFirewallPolicyV2Request>(
    {
      firewallPolicyV2Arn: s.optional(s.string()),
      firewallPolicyV2Name: s.optional(s.string()),
      ruleOutputFormat: s.optional(s.lazy(() => ruleOutputFormatAwsNetworkFirewallFirewallPolicyV2ApiSchema)),
      _keysMap: {
        firewallPolicyV2Arn: "FirewallPolicyV2Arn",
        firewallPolicyV2Name: "FirewallPolicyV2Name",
        ruleOutputFormat: "RuleOutputFormat",
      },
    },
    { additionalProperties: s.json() },
  );
