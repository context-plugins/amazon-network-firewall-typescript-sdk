import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The readiness of the configured firewall to handle network traffic across all of the Availability
 * Zones where you have it configured. This setting is READY only when the
 * ConfigurationSyncStateSummary value is IN_SYNC and the Attachment Status values for all of the
 * configured subnets are READY.
 */
export const StatusFirewallStatus = {
  Provisioning: "PROVISIONING",
  Deleting: "DELETING",
  Ready: "READY",
  Failed: "FAILED",
} as const;
export type StatusFirewallStatus =
  | (typeof StatusFirewallStatus)[keyof typeof StatusFirewallStatus]
  | (string & {});

export const statusFirewallStatusSchema: EnumSchema<StatusFirewallStatus> =
  s.enumOf<StatusFirewallStatus>(StatusFirewallStatus);
