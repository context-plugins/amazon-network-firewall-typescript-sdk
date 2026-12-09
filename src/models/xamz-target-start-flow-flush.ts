import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartFlowFlush = {
  NetworkFirewall20201112StartFlowFlush: "NetworkFirewall_20201112.StartFlowFlush",
} as const;
export type XAmzTargetStartFlowFlush =
  | (typeof XAmzTargetStartFlowFlush)[keyof typeof XAmzTargetStartFlowFlush]
  | (string & {});

export const xAmzTargetStartFlowFlushSchema: EnumSchema<XAmzTargetStartFlowFlush> =
  s.enumOf<XAmzTargetStartFlowFlush>(XAmzTargetStartFlowFlush);
