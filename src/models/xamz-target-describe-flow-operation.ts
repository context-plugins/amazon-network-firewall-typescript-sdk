import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFlowOperation = {
  NetworkFirewall20201112DescribeFlowOperation: "NetworkFirewall_20201112.DescribeFlowOperation",
} as const;
export type XAmzTargetDescribeFlowOperation =
  | (typeof XAmzTargetDescribeFlowOperation)[keyof typeof XAmzTargetDescribeFlowOperation]
  | (string & {});

export const xAmzTargetDescribeFlowOperationSchema: EnumSchema<XAmzTargetDescribeFlowOperation> =
  s.enumOf<XAmzTargetDescribeFlowOperation>(XAmzTargetDescribeFlowOperation);
