import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilityZoneMappingSchema, type AvailabilityZoneMapping } from "./availability-zone-mapping.js";

export type AssociateAvailabilityZonesResponse = {
  /** The Amazon Resource Name (ARN) of the firewall. */
  firewallArn?: string;
  /**
   * The descriptive name of the firewall. You can't change the name of a firewall after you create
   * it.
   */
  firewallName?: string;
  /**
   * The Availability Zones where Network Firewall created firewall endpoints. Each mapping
   * specifies an Availability Zone where the firewall processes traffic.
   */
  availabilityZoneMappings?: AvailabilityZoneMapping[];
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateAvailabilityZonesResponseSchema: Schema<AssociateAvailabilityZonesResponse> =
  s.object<AssociateAvailabilityZonesResponse>(
    {
      firewallArn: s.optional(s.string()),
      firewallName: s.optional(s.string()),
      availabilityZoneMappings: s.optional(s.array(s.lazy(() => availabilityZoneMappingSchema))),
      updateToken: s.optional(s.string()),
      _keysMap: {
        firewallArn: "FirewallArn",
        firewallName: "FirewallName",
        availabilityZoneMappings: "AvailabilityZoneMappings",
        updateToken: "UpdateToken",
      },
    },
    { additionalProperties: s.json() },
  );
