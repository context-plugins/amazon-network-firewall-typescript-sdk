import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisTypeSchema, type AnalysisType } from "./analysis-type.js";

export type AnalysisReport = {
  /** The unique ID of the query that ran when you requested an analysis report. */
  analysisReportId?: string;
  /** The type of traffic that will be used to generate a report. */
  analysisType?: AnalysisType;
  /** The date and time the analysis report was ran. */
  reportTime?: Date;
  /**
   * The status of the analysis report you specify. Statuses include RUNNING, COMPLETED, or FAILED.
   */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisReportSchema: Schema<AnalysisReport> = s.object<AnalysisReport>(
  {
    analysisReportId: s.optional(s.string()),
    analysisType: s.optional(s.lazy(() => analysisTypeSchema)),
    reportTime: s.optional(s.dateTime()),
    status: s.optional(s.string()),
    _keysMap: {
      analysisReportId: "AnalysisReportId",
      analysisType: "AnalysisType",
      reportTime: "ReportTime",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
