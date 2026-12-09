import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartFlowCapture = {
  NetworkFirewall20201112StartFlowCapture: "NetworkFirewall_20201112.StartFlowCapture",
} as const;
export type XAmzTargetStartFlowCapture =
  | (typeof XAmzTargetStartFlowCapture)[keyof typeof XAmzTargetStartFlowCapture]
  | (string & {});

export const xAmzTargetStartFlowCaptureSchema: EnumSchema<XAmzTargetStartFlowCapture> =
  s.enumOf<XAmzTargetStartFlowCapture>(XAmzTargetStartFlowCapture);
