import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firewallStatusSchema, type FirewallStatus } from "./firewall-status.js";
import { firewallSchema, type Firewall } from "./firewall.js";

export type CreateFirewallResponse = {
  firewall?: Firewall;
  firewallStatus?: FirewallStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFirewallResponseSchema: Schema<CreateFirewallResponse> = s.object<CreateFirewallResponse>(
  {
    firewall: s.optional(s.lazy(() => firewallSchema)),
    firewallStatus: s.optional(s.lazy(() => firewallStatusSchema)),
    _keysMap: {
      firewall: "Firewall",
      firewallStatus: "FirewallStatus",
    },
  },
  { additionalProperties: s.json() },
);
