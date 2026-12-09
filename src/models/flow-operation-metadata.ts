import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowOperationStatusSchema, type FlowOperationStatus } from "./flow-operation-status.js";
import { flowOperationTypeSchema, type FlowOperationType } from "./flow-operation-type.js";

export type FlowOperationMetadata = {
  /**
   * A unique identifier for the flow operation. This ID is returned in the responses to start and
   * list commands. You provide to describe commands.
   */
  flowOperationId?: string;
  /** Defines the type of FlowOperation. */
  flowOperationType?: FlowOperationType;
  /** A timestamp indicating when the Suricata engine identified flows impacted by an operation. */
  flowRequestTimestamp?: Date;
  /**
   * Returns the status of the flow operation. This string is returned in the responses to start,
   * list, and describe commands. If the status is COMPLETED_WITH_ERRORS, results may be returned
   * with any number of Flows missing from the response. If the status is FAILED, Flows returned
   * will be empty.
   */
  flowOperationStatus?: FlowOperationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowOperationMetadataSchema: Schema<FlowOperationMetadata> = s.object<FlowOperationMetadata>(
  {
    flowOperationId: s.optional(s.string()),
    flowOperationType: s.optional(s.lazy(() => flowOperationTypeSchema)),
    flowRequestTimestamp: s.optional(s.dateTime()),
    flowOperationStatus: s.optional(s.lazy(() => flowOperationStatusSchema)),
    _keysMap: {
      flowOperationId: "FlowOperationId",
      flowOperationType: "FlowOperationType",
      flowRequestTimestamp: "FlowRequestTimestamp",
      flowOperationStatus: "FlowOperationStatus",
    },
  },
  { additionalProperties: s.json() },
);
