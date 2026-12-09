import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An optional string that defines whether any or all operation types are returned. */
export const FlowOperationTypeListFlowOperationsRequest = {
  FlowFlush: "FLOW_FLUSH",
  FlowCapture: "FLOW_CAPTURE",
} as const;
export type FlowOperationTypeListFlowOperationsRequest =
  | (typeof FlowOperationTypeListFlowOperationsRequest)[keyof typeof FlowOperationTypeListFlowOperationsRequest]
  | (string & {});

export const flowOperationTypeListFlowOperationsRequestSchema: EnumSchema<FlowOperationTypeListFlowOperationsRequest> =
  s.enumOf<FlowOperationTypeListFlowOperationsRequest>(FlowOperationTypeListFlowOperationsRequest);
