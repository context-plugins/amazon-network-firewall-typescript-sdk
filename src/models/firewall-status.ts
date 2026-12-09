import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityUsageSummarySchema, type CapacityUsageSummary } from "./capacity-usage-summary.js";
import {
  configurationSyncStateSummarySchema,
  type ConfigurationSyncStateSummary,
} from "./configuration-sync-state-summary.js";
import { statusFirewallStatusSchema, type StatusFirewallStatus } from "./status-firewall-status.js";
import { syncStateSchema, type SyncState } from "./sync-state.js";
import {
  transitGatewayAttachmentSyncStateSchema,
  type TransitGatewayAttachmentSyncState,
} from "./transit-gateway-attachment-sync-state.js";

export type FirewallStatus = {
  /**
   * The readiness of the configured firewall to handle network traffic across all of the
   * Availability Zones where you have it configured. This setting is READY only when the
   * ConfigurationSyncStateSummary value is IN_SYNC and the Attachment Status values for all of the
   * configured subnets are READY.
   */
  status: StatusFirewallStatus;
  /**
   * The configuration sync state for the firewall. This summarizes the Config settings in the
   * SyncStates for this firewall status object. When you create a firewall or update its
   * configuration, for example by adding a rule group to its firewall policy, Network Firewall
   * distributes the configuration changes to all Availability Zones that have subnets defined for
   * the firewall. This summary indicates whether the configuration changes have been applied
   * everywhere. This status must be IN_SYNC for the firewall to be ready for use, but it doesn't
   * indicate that the firewall is ready. The Status setting in
   */
  configurationSyncStateSummary: ConfigurationSyncStateSummary;
  /**
   * Status for the subnets that you've configured in the firewall. This contains one array element
   * per Availability Zone where you've configured a subnet in the firewall. These objects provide
   * detailed information for the settings ConfigurationSyncStateSummary and Status.
   */
  syncStates?: Record<string, SyncState>;
  capacityUsageSummary?: CapacityUsageSummary;
  transitGatewayAttachmentSyncState?: TransitGatewayAttachmentSyncState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallStatusSchema: Schema<FirewallStatus> = s.object<FirewallStatus>(
  {
    status: statusFirewallStatusSchema,
    configurationSyncStateSummary: configurationSyncStateSummarySchema,
    syncStates: s.optional(
      s.record(
        s.string(),
        s.lazy(() => syncStateSchema),
      ),
    ),
    capacityUsageSummary: s.optional(s.lazy(() => capacityUsageSummarySchema)),
    transitGatewayAttachmentSyncState: s.optional(s.lazy(() => transitGatewayAttachmentSyncStateSchema)),
    _keysMap: {
      status: "Status",
      configurationSyncStateSummary: "ConfigurationSyncStateSummary",
      syncStates: "SyncStates",
      capacityUsageSummary: "CapacityUsageSummary",
      transitGatewayAttachmentSyncState: "TransitGatewayAttachmentSyncState",
    },
  },
  { additionalProperties: s.json() },
);
