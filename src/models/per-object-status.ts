import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { syncStatusSchema, type SyncStatus } from "./sync-status.js";

export type PerObjectStatus = {
  /** Indicates whether this object is in sync with the version indicated in the update token. */
  syncStatus?: SyncStatus;
  /** The current version of the object that is either in sync or pending synchronization. */
  updateToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const perObjectStatusSchema: Schema<PerObjectStatus> = s.object<PerObjectStatus>(
  {
    syncStatus: s.optional(s.lazy(() => syncStatusSchema)),
    updateToken: s.optional(s.string()),
    _keysMap: {
      syncStatus: "SyncStatus",
      updateToken: "UpdateToken",
    },
  },
  { additionalProperties: s.json() },
);
