import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartAnalysisReportResponse = {
  /** The unique ID of the query that ran when you requested an analysis report. */
  analysisReportId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAnalysisReportResponseSchema: Schema<StartAnalysisReportResponse> =
  s.object<StartAnalysisReportResponse>(
    {
      analysisReportId: s.string(),
      _keysMap: {
        analysisReportId: "AnalysisReportId",
      },
    },
    { additionalProperties: s.json() },
  );
