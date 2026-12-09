import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Returns the status of the flow operation. This string is returned in the responses to start,
 * list, and describe commands. If the status is COMPLETED_WITH_ERRORS, results may be returned with
 * any number of Flows missing from the response. If the status is FAILED, Flows returned will be
 * empty.
 */
export const FlowOperationStatus = {
  Completed: "COMPLETED",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  CompletedWithErrors: "COMPLETED_WITH_ERRORS",
} as const;
export type FlowOperationStatus =
  | (typeof FlowOperationStatus)[keyof typeof FlowOperationStatus]
  | (string & {});

export const flowOperationStatusSchema: EnumSchema<FlowOperationStatus> =
  s.enumOf<FlowOperationStatus>(FlowOperationStatus);
