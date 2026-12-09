import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firewallStatusSchema, type FirewallStatus } from "./firewall-status.js";
import { firewallSchema, type Firewall } from "./firewall.js";

export type DescribeFirewallResponse = {
  /**
   * An optional token that you can use for optimistic locking. Network Firewall returns a token to
   * your requests that access the firewall. The token marks the state of the firewall resource at
   * the time of the request. To make an unconditional change to the firewall, omit the token in
   * your update request. Without the token, Network Firewall performs your updates regardless of
   * whether the firewall has changed since you last retrieved it. To make a conditional change to
   * the firewall, provide the token in your update request. Network Firewall uses the token to
   * ensure that the firewall hasn't changed s
   */
  updateToken?: string;
  firewall?: Firewall;
  firewallStatus?: FirewallStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFirewallResponseSchema: Schema<DescribeFirewallResponse> =
  s.object<DescribeFirewallResponse>(
    {
      updateToken: s.optional(s.string()),
      firewall: s.optional(s.lazy(() => firewallSchema)),
      firewallStatus: s.optional(s.lazy(() => firewallStatusSchema)),
      _keysMap: {
        updateToken: "UpdateToken",
        firewall: "Firewall",
        firewallStatus: "FirewallStatus",
      },
    },
    { additionalProperties: s.json() },
  );
