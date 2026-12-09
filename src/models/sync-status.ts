import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether this object is in sync with the version indicated in the update token. */
export const SyncStatus = {
  Pending: "PENDING",
  InSync: "IN_SYNC",
  CapacityConstrained: "CAPACITY_CONSTRAINED",
  NotSubscribed: "NOT_SUBSCRIBED",
  Deprecated: "DEPRECATED",
} as const;
export type SyncStatus = (typeof SyncStatus)[keyof typeof SyncStatus] | (string & {});

export const syncStatusSchema: EnumSchema<SyncStatus> = s.enumOf<SyncStatus>(SyncStatus);
