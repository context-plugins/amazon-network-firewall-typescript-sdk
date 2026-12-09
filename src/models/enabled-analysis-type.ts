import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EnabledAnalysisType = {
  TlsSni: "TLS_SNI",
  HttpHost: "HTTP_HOST",
} as const;
export type EnabledAnalysisType =
  | (typeof EnabledAnalysisType)[keyof typeof EnabledAnalysisType]
  | (string & {});

export const enabledAnalysisTypeSchema: EnumSchema<EnabledAnalysisType> =
  s.enumOf<EnabledAnalysisType>(EnabledAnalysisType);
