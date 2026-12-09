import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisTypeSchema, type AnalysisType } from "./analysis-type.js";

export type StartAnalysisReportRequest = {
  /**
   * The descriptive name of the firewall. You can't change the name of a firewall after you create
   * it. You must specify the ARN or the name, and you can specify both.
   */
  firewallName?: string;
  /**
   * The Amazon Resource Name (ARN) of the firewall. You must specify the ARN or the name, and you
   * can specify both.
   */
  firewallArn?: string;
  /** The type of traffic that will be used to generate a report. */
  analysisType: AnalysisType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAnalysisReportRequestSchema: Schema<StartAnalysisReportRequest> =
  s.object<StartAnalysisReportRequest>(
    {
      firewallName: s.optional(s.string()),
      firewallArn: s.optional(s.string()),
      analysisType: analysisTypeSchema,
      _keysMap: {
        firewallName: "FirewallName",
        firewallArn: "FirewallArn",
        analysisType: "AnalysisType",
      },
    },
    { additionalProperties: s.json() },
  );
