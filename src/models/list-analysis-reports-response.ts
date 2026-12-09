import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisReportSchema, type AnalysisReport } from "./analysis-report.js";

export type ListAnalysisReportsResponse = {
  /**
   * The id and ReportTime associated with a requested analysis report. Does not provide the status
   * of the analysis report.
   */
  analysisReports?: AnalysisReport[];
  /**
   * When you request a list of objects with a MaxResults setting, if the number of objects that are
   * still available for retrieval exceeds the maximum you requested, Network Firewall returns a
   * NextToken value in the response. To retrieve the next batch of objects, use the token returned
   * from the prior request in your next request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAnalysisReportsResponseSchema: Schema<ListAnalysisReportsResponse> =
  s.object<ListAnalysisReportsResponse>(
    {
      analysisReports: s.optional(s.array(s.lazy(() => analysisReportSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        analysisReports: "AnalysisReports",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
