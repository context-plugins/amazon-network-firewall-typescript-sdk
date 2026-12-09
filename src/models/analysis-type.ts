import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of traffic that will be used to generate a report. */
export const AnalysisType = {
  TlsSni: "TLS_SNI",
  HttpHost: "HTTP_HOST",
} as const;
export type AnalysisType = (typeof AnalysisType)[keyof typeof AnalysisType] | (string & {});

export const analysisTypeSchema: EnumSchema<AnalysisType> = s.enumOf<AnalysisType>(AnalysisType);
