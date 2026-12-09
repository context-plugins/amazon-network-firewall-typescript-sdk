import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UniqueSources = {
  /** The number of unique source IP addresses that connected to a domain. */
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uniqueSourcesSchema: Schema<UniqueSources> = s.object<UniqueSources>(
  {
    count: s.optional(s.int()),
    _keysMap: {
      count: "Count",
    },
  },
  { additionalProperties: s.json() },
);
