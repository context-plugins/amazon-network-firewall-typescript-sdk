import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAnalysisReports = {
  NetworkFirewall20201112ListAnalysisReports: "NetworkFirewall_20201112.ListAnalysisReports",
} as const;
export type XAmzTargetListAnalysisReports =
  | (typeof XAmzTargetListAnalysisReports)[keyof typeof XAmzTargetListAnalysisReports]
  | (string & {});

export const xAmzTargetListAnalysisReportsSchema: EnumSchema<XAmzTargetListAnalysisReports> =
  s.enumOf<XAmzTargetListAnalysisReports>(XAmzTargetListAnalysisReports);
