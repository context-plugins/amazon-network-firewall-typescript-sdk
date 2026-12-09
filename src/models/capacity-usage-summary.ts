import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cidrSummarySchema, type CidrSummary } from "./cidr-summary.js";

export type CapacityUsageSummary = {
  cidRs?: CidrSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityUsageSummarySchema: Schema<CapacityUsageSummary> = s.object<CapacityUsageSummary>(
  {
    cidRs: s.optional(s.lazy(() => cidrSummarySchema)),
    _keysMap: {
      cidRs: "CIDRs",
    },
  },
  { additionalProperties: s.json() },
);
