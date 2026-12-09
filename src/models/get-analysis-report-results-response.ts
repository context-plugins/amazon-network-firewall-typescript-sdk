import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisTypeReportResultSchema,
  type AnalysisTypeReportResult,
} from "./analysis-type-report-result.js";
import { analysisTypeSchema, type AnalysisType } from "./analysis-type.js";

export type GetAnalysisReportResultsResponse = {
  /**
   * The status of the analysis report you specify. Statuses include RUNNING, COMPLETED, or FAILED.
   */
  status?: string;
  /**
   * The date and time within the last 30 days from which to start retrieving analysis data, in UTC
   * format (for example, YYYY-MM-DDTHH:MM:SSZ.
   */
  startTime?: Date;
  /**
   * The date and time, up to the current date, from which to stop retrieving analysis data, in UTC
   * format (for example, YYYY-MM-DDTHH:MM:SSZ).
   */
  endTime?: Date;
  /** The date and time the analysis report was ran. */
  reportTime?: Date;
  /** The type of traffic that will be used to generate a report. */
  analysisType?: AnalysisType;
  /**
   * When you request a list of objects with a MaxResults setting, if the number of objects that are
   * still available for retrieval exceeds the maximum you requested, Network Firewall returns a
   * NextToken value in the response. To retrieve the next batch of objects, use the token returned
   * from the prior request in your next request.
   */
  nextToken?: string;
  /** Retrieves the results of a traffic analysis report. */
  analysisReportResults?: AnalysisTypeReportResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAnalysisReportResultsResponseSchema: Schema<GetAnalysisReportResultsResponse> =
  s.object<GetAnalysisReportResultsResponse>(
    {
      status: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      reportTime: s.optional(s.dateTime()),
      analysisType: s.optional(s.lazy(() => analysisTypeSchema)),
      nextToken: s.optional(s.string()),
      analysisReportResults: s.optional(s.array(s.lazy(() => analysisTypeReportResultSchema))),
      _keysMap: {
        status: "Status",
        startTime: "StartTime",
        endTime: "EndTime",
        reportTime: "ReportTime",
        analysisType: "AnalysisType",
        nextToken: "NextToken",
        analysisReportResults: "AnalysisReportResults",
      },
    },
    { additionalProperties: s.json() },
  );
