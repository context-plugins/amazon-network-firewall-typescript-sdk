import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  availabilityZoneMetadataSchema,
  type AvailabilityZoneMetadata,
} from "./availability-zone-metadata.js";
import { statusFirewallStatusSchema, type StatusFirewallStatus } from "./status-firewall-status.js";

export type DescribeFirewallMetadataResponse = {
  /** The Amazon Resource Name (ARN) of the firewall. */
  firewallArn?: string;
  /** The Amazon Resource Name (ARN) of the firewall policy. */
  firewallPolicyArn?: string;
  /** A description of the firewall. */
  description?: string;
  /**
   * The readiness of the configured firewall to handle network traffic across all of the
   * Availability Zones where you have it configured. This setting is READY only when the
   * ConfigurationSyncStateSummary value is IN_SYNC and the Attachment Status values for all of the
   * configured subnets are READY.
   */
  status?: StatusFirewallStatus;
  /**
   * The Availability Zones that the firewall currently supports. This includes all Availability
   * Zones for which the firewall has a subnet defined.
   */
  supportedAvailabilityZones?: Record<string, AvailabilityZoneMetadata>;
  /**
   * The unique identifier of the transit gateway attachment associated with this firewall. This
   * field is only present for transit gateway-attached firewalls.
   */
  transitGatewayAttachmentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFirewallMetadataResponseSchema: Schema<DescribeFirewallMetadataResponse> =
  s.object<DescribeFirewallMetadataResponse>(
    {
      firewallArn: s.optional(s.string()),
      firewallPolicyArn: s.optional(s.string()),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusFirewallStatusSchema)),
      supportedAvailabilityZones: s.optional(
        s.record(
          s.string(),
          s.lazy(() => availabilityZoneMetadataSchema),
        ),
      ),
      transitGatewayAttachmentId: s.optional(s.string()),
      _keysMap: {
        firewallArn: "FirewallArn",
        firewallPolicyArn: "FirewallPolicyArn",
        description: "Description",
        status: "Status",
        supportedAvailabilityZones: "SupportedAvailabilityZones",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
      },
    },
    { additionalProperties: s.json() },
  );
