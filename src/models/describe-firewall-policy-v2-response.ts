import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  firewallPolicyV2ResponseSchema,
  type FirewallPolicyV2Response,
} from "./firewall-policy-v2-response.js";
import { firewallPolicyV2Schema, type FirewallPolicyV2 } from "./firewall-policy-v2.js";

export type DescribeFirewallPolicyV2Response = {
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
  firewallPolicyV2Response: FirewallPolicyV2Response;
  firewallPolicyV2?: FirewallPolicyV2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFirewallPolicyV2ResponseSchema: Schema<DescribeFirewallPolicyV2Response> =
  s.object<DescribeFirewallPolicyV2Response>(
    {
      updateToken: s.string(),
      firewallPolicyV2Response: firewallPolicyV2ResponseSchema,
      firewallPolicyV2: s.optional(s.lazy(() => firewallPolicyV2Schema)),
      _keysMap: {
        updateToken: "UpdateToken",
        firewallPolicyV2Response: "FirewallPolicyV2Response",
        firewallPolicyV2: "FirewallPolicyV2",
      },
    },
    { additionalProperties: s.json() },
  );
