import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firewallPolicyResponseSchema, type FirewallPolicyResponse } from "./firewall-policy-response.js";
import { firewallPolicySchema, type FirewallPolicy } from "./firewall-policy.js";

export type DescribeFirewallPolicyResponse = {
  /**
   * A token used for optimistic locking. Network Firewall returns a token to your requests that
   * access the firewall policy. The token marks the state of the policy resource at the time of the
   * request. To make changes to the policy, you provide the token in your request. Network Firewall
   * uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has
   * changed, the operation fails with an InvalidTokenException. If this happens, retrieve the
   * firewall policy again to get a current copy of it with current token. Reapply your changes as
   * needed, then try the operation again
   */
  updateToken: string;
  firewallPolicyResponse: FirewallPolicyResponse;
  firewallPolicy?: FirewallPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFirewallPolicyResponseSchema: Schema<DescribeFirewallPolicyResponse> =
  s.object<DescribeFirewallPolicyResponse>(
    {
      updateToken: s.string(),
      firewallPolicyResponse: firewallPolicyResponseSchema,
      firewallPolicy: s.optional(s.lazy(() => firewallPolicySchema)),
      _keysMap: {
        updateToken: "UpdateToken",
        firewallPolicyResponse: "FirewallPolicyResponse",
        firewallPolicy: "FirewallPolicy",
      },
    },
    { additionalProperties: s.json() },
  );
