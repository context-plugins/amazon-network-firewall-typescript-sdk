import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the container association. After deletion is initiated, the status is
 * DELETING.
 */
export const StatusDeleteContainerAssociationResponse = {
  Active: "ACTIVE",
  Creating: "CREATING",
  Deleting: "DELETING",
  Updating: "UPDATING",
} as const;
export type StatusDeleteContainerAssociationResponse =
  | (typeof StatusDeleteContainerAssociationResponse)[keyof typeof StatusDeleteContainerAssociationResponse]
  | (string & {});

export const statusDeleteContainerAssociationResponseSchema: EnumSchema<StatusDeleteContainerAssociationResponse> =
  s.enumOf<StatusDeleteContainerAssociationResponse>(StatusDeleteContainerAssociationResponse);
