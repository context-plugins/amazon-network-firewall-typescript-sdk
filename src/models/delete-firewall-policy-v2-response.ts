import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  firewallPolicyV2ResponseSchema,
  type FirewallPolicyV2Response,
} from "./firewall-policy-v2-response.js";

export type DeleteFirewallPolicyV2Response = {
  firewallPolicyV2Response: FirewallPolicyV2Response;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFirewallPolicyV2ResponseSchema: Schema<DeleteFirewallPolicyV2Response> =
  s.object<DeleteFirewallPolicyV2Response>(
    {
      firewallPolicyV2Response: firewallPolicyV2ResponseSchema,
      _keysMap: {
        firewallPolicyV2Response: "FirewallPolicyV2Response",
      },
    },
    { additionalProperties: s.json() },
  );
