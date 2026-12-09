import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAnalysisReportResults = {
  NetworkFirewall20201112GetAnalysisReportResults: "NetworkFirewall_20201112.GetAnalysisReportResults",
} as const;
export type XAmzTargetGetAnalysisReportResults =
  | (typeof XAmzTargetGetAnalysisReportResults)[keyof typeof XAmzTargetGetAnalysisReportResults]
  | (string & {});

export const xAmzTargetGetAnalysisReportResultsSchema: EnumSchema<XAmzTargetGetAnalysisReportResults> =
  s.enumOf<XAmzTargetGetAnalysisReportResults>(XAmzTargetGetAnalysisReportResults);
