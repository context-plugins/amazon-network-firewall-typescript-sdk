import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The readiness of the configured firewall endpoint to handle network traffic. */
export const StatusVpcEndpointAssociationStatus = {
  Provisioning: "PROVISIONING",
  Deleting: "DELETING",
  Ready: "READY",
  Failed: "FAILED",
} as const;
export type StatusVpcEndpointAssociationStatus =
  | (typeof StatusVpcEndpointAssociationStatus)[keyof typeof StatusVpcEndpointAssociationStatus]
  | (string & {});

export const statusVpcEndpointAssociationStatusSchema: EnumSchema<StatusVpcEndpointAssociationStatus> =
  s.enumOf<StatusVpcEndpointAssociationStatus>(StatusVpcEndpointAssociationStatus);
