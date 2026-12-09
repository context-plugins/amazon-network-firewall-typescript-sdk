import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firewallPolicyResponseSchema, type FirewallPolicyResponse } from "./firewall-policy-response.js";

export type CreateFirewallPolicyResponse = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFirewallPolicyResponseSchema: Schema<CreateFirewallPolicyResponse> =
  s.object<CreateFirewallPolicyResponse>(
    {
      updateToken: s.string(),
      firewallPolicyResponse: firewallPolicyResponseSchema,
      _keysMap: {
        updateToken: "UpdateToken",
        firewallPolicyResponse: "FirewallPolicyResponse",
      },
    },
    { additionalProperties: s.json() },
  );
