import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFlowOperationResults = {
  NetworkFirewall20201112ListFlowOperationResults: "NetworkFirewall_20201112.ListFlowOperationResults",
} as const;
export type XAmzTargetListFlowOperationResults =
  | (typeof XAmzTargetListFlowOperationResults)[keyof typeof XAmzTargetListFlowOperationResults]
  | (string & {});

export const xAmzTargetListFlowOperationResultsSchema: EnumSchema<XAmzTargetListFlowOperationResults> =
  s.enumOf<XAmzTargetListFlowOperationResults>(XAmzTargetListFlowOperationResults);
