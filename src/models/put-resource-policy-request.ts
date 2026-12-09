import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutResourcePolicyRequest = {
  /**
   * The Amazon Resource Name (ARN) of the account that you want to share your Network Firewall
   * resources with.
   */
  resourceArn: string;
  /**
   * The IAM policy statement that lists the accounts that you want to share your Network Firewall
   * resources with and the operations that you want the accounts to be able to perform. For a rule
   * group resource, you can specify the following operations in the Actions section of the
   * statement: network-firewall:CreateFirewallPolicy network-firewall:UpdateFirewallPolicy
   * network-firewall:ListRuleGroups For a firewall policy resource, you can specify the following
   * operations in the Actions section of the statement: network-firewall:AssociateFirewallPolicy
   * network-firewall:ListFirewallPolicies For a firewa
   */
  policy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putResourcePolicyRequestSchema: Schema<PutResourcePolicyRequest> =
  s.object<PutResourcePolicyRequest>(
    {
      resourceArn: s.string(),
      policy: s.string(),
      _keysMap: {
        resourceArn: "ResourceArn",
        policy: "Policy",
      },
    },
    { additionalProperties: s.json() },
  );
