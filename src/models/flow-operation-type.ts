import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Defines the type of FlowOperation. */
export const FlowOperationType = {
  FlowFlush: "FLOW_FLUSH",
  FlowCapture: "FLOW_CAPTURE",
} as const;
export type FlowOperationType = (typeof FlowOperationType)[keyof typeof FlowOperationType] | (string & {});

export const flowOperationTypeSchema: EnumSchema<FlowOperationType> =
  s.enumOf<FlowOperationType>(FlowOperationType);
