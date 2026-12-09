import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Hits = {
  /** The number of attempts made to access a domain. */
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hitsSchema: Schema<Hits> = s.object<Hits>(
  {
    count: s.optional(s.int()),
    _keysMap: {
      count: "Count",
    },
  },
  { additionalProperties: s.json() },
);
