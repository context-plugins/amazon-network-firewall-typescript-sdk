import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The configuration sync state for the firewall. This summarizes the Config settings in the
 * SyncStates for this firewall status object. When you create a firewall or update its
 * configuration, for example by adding a rule group to its firewall policy, Network Firewall
 * distributes the configuration changes to all Availability Zones that have subnets defined for the
 * firewall. This summary indicates whether the configuration changes have been applied everywhere.
 * This status must be IN_SYNC for the firewall to be ready for use, but it doesn't indicate that
 * the firewall is ready. The Status setting in
 */
export const ConfigurationSyncStateSummary = {
  Pending: "PENDING",
  InSync: "IN_SYNC",
  CapacityConstrained: "CAPACITY_CONSTRAINED",
} as const;
export type ConfigurationSyncStateSummary =
  | (typeof ConfigurationSyncStateSummary)[keyof typeof ConfigurationSyncStateSummary]
  | (string & {});

export const configurationSyncStateSummarySchema: EnumSchema<ConfigurationSyncStateSummary> =
  s.enumOf<ConfigurationSyncStateSummary>(ConfigurationSyncStateSummary);
