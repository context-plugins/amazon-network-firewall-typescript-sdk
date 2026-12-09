import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFlowOperations = {
  NetworkFirewall20201112ListFlowOperations: "NetworkFirewall_20201112.ListFlowOperations",
} as const;
export type XAmzTargetListFlowOperations =
  | (typeof XAmzTargetListFlowOperations)[keyof typeof XAmzTargetListFlowOperations]
  | (string & {});

export const xAmzTargetListFlowOperationsSchema: EnumSchema<XAmzTargetListFlowOperations> =
  s.enumOf<XAmzTargetListFlowOperations>(XAmzTargetListFlowOperations);
