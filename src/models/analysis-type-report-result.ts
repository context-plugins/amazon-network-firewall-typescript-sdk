import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hitsSchema, type Hits } from "./hits.js";
import { uniqueSourcesSchema, type UniqueSources } from "./unique-sources.js";

export type AnalysisTypeReportResult = {
  /** The type of traffic captured by the analysis report. */
  protocol?: string;
  /** The date and time any domain was first accessed (within the last 30 day period). */
  firstAccessed?: Date;
  /** The date and time any domain was last accessed (within the last 30 day period). */
  lastAccessed?: Date;
  /** The most frequently accessed domains. */
  domain?: string;
  hits?: Hits;
  uniqueSources?: UniqueSources;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisTypeReportResultSchema: Schema<AnalysisTypeReportResult> =
  s.object<AnalysisTypeReportResult>(
    {
      protocol: s.optional(s.string()),
      firstAccessed: s.optional(s.dateTime()),
      lastAccessed: s.optional(s.dateTime()),
      domain: s.optional(s.string()),
      hits: s.optional(s.lazy(() => hitsSchema)),
      uniqueSources: s.optional(s.lazy(() => uniqueSourcesSchema)),
      _keysMap: {
        protocol: "Protocol",
        firstAccessed: "FirstAccessed",
        lastAccessed: "LastAccessed",
        domain: "Domain",
        hits: "Hits",
        uniqueSources: "UniqueSources",
      },
    },
    { additionalProperties: s.json() },
  );
