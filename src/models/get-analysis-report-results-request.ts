import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAnalysisReportResultsRequest = {
  /**
   * The descriptive name of the firewall. You can't change the name of a firewall after you create
   * it. You must specify the ARN or the name, and you can specify both.
   */
  firewallName?: string;
  /** The unique ID of the query that ran when you requested an analysis report. */
  analysisReportId: string;
  /**
   * The Amazon Resource Name (ARN) of the firewall. You must specify the ARN or the name, and you
   * can specify both.
   */
  firewallArn?: string;
  /**
   * When you request a list of objects with a MaxResults setting, if the number of objects that are
   * still available for retrieval exceeds the maximum you requested, Network Firewall returns a
   * NextToken value in the response. To retrieve the next batch of objects, use the token returned
   * from the prior request in your next request.
   */
  nextToken?: string;
  /**
   * The maximum number of objects that you want Network Firewall to return for this request. If
   * more objects are available, in the response, Network Firewall provides a NextToken value that
   * you can use in a subsequent call to get the next batch of objects.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAnalysisReportResultsRequestSchema: Schema<GetAnalysisReportResultsRequest> =
  s.object<GetAnalysisReportResultsRequest>(
    {
      firewallName: s.optional(s.string()),
      analysisReportId: s.string(),
      firewallArn: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        firewallName: "FirewallName",
        analysisReportId: "AnalysisReportId",
        firewallArn: "FirewallArn",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
