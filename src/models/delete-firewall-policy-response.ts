import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firewallPolicyResponseSchema, type FirewallPolicyResponse } from "./firewall-policy-response.js";

export type DeleteFirewallPolicyResponse = {
  firewallPolicyResponse: FirewallPolicyResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFirewallPolicyResponseSchema: Schema<DeleteFirewallPolicyResponse> =
  s.object<DeleteFirewallPolicyResponse>(
    {
      firewallPolicyResponse: firewallPolicyResponseSchema,
      _keysMap: {
        firewallPolicyResponse: "FirewallPolicyResponse",
      },
    },
    { additionalProperties: s.json() },
  );
