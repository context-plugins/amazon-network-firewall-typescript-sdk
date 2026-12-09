import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartAnalysisReport = {
  NetworkFirewall20201112StartAnalysisReport: "NetworkFirewall_20201112.StartAnalysisReport",
} as const;
export type XAmzTargetStartAnalysisReport =
  | (typeof XAmzTargetStartAnalysisReport)[keyof typeof XAmzTargetStartAnalysisReport]
  | (string & {});

export const xAmzTargetStartAnalysisReportSchema: EnumSchema<XAmzTargetStartAnalysisReport> =
  s.enumOf<XAmzTargetStartAnalysisReport>(XAmzTargetStartAnalysisReport);
