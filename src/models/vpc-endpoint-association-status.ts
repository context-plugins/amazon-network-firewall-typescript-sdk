import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { azSyncStateSchema, type AzSyncState } from "./az-sync-state.js";
import {
  statusVpcEndpointAssociationStatusSchema,
  type StatusVpcEndpointAssociationStatus,
} from "./status-vpc-endpoint-association-status.js";

export type VpcEndpointAssociationStatus = {
  /** The readiness of the configured firewall endpoint to handle network traffic. */
  status: StatusVpcEndpointAssociationStatus;
  /**
   * The list of the Availability Zone sync states for all subnets that are defined by the firewall.
   */
  associationSyncState?: Record<string, AzSyncState>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcEndpointAssociationStatusSchema: Schema<VpcEndpointAssociationStatus> =
  s.object<VpcEndpointAssociationStatus>(
    {
      status: statusVpcEndpointAssociationStatusSchema,
      associationSyncState: s.optional(
        s.record(
          s.string(),
          s.lazy(() => azSyncStateSchema),
        ),
      ),
      _keysMap: {
        status: "Status",
        associationSyncState: "AssociationSyncState",
      },
    },
    { additionalProperties: s.json() },
  );
