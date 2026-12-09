import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFirewallPolicyRequest = {
  /**
   * The descriptive name of the firewall policy. You can't change the name of a firewall policy
   * after you create it. You must specify the ARN or the name, and you can specify both.
   */
  firewallPolicyName?: string;
  /**
   * The Amazon Resource Name (ARN) of the firewall policy. You must specify the ARN or the name,
   * and you can specify both.
   */
  firewallPolicyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFirewallPolicyRequestSchema: Schema<DescribeFirewallPolicyRequest> =
  s.object<DescribeFirewallPolicyRequest>(
    {
      firewallPolicyName: s.optional(s.string()),
      firewallPolicyArn: s.optional(s.string()),
      _keysMap: {
        firewallPolicyName: "FirewallPolicyName",
        firewallPolicyArn: "FirewallPolicyArn",
      },
    },
    { additionalProperties: s.json() },
  );
