import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteContainerAssociationResponseSchema,
  type StatusDeleteContainerAssociationResponse,
} from "./status-delete-container-association-response.js";

export type DeleteContainerAssociationResponse = {
  /** The descriptive name of the container association. */
  containerAssociationName?: string;
  /** The Amazon Resource Name (ARN) of the container association. */
  containerAssociationArn?: string;
  /**
   * The current status of the container association. After deletion is initiated, the status is
   * DELETING.
   */
  status?: StatusDeleteContainerAssociationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteContainerAssociationResponseSchema: Schema<DeleteContainerAssociationResponse> =
  s.object<DeleteContainerAssociationResponse>(
    {
      containerAssociationName: s.optional(s.string()),
      containerAssociationArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusDeleteContainerAssociationResponseSchema)),
      _keysMap: {
        containerAssociationName: "ContainerAssociationName",
        containerAssociationArn: "ContainerAssociationArn",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
