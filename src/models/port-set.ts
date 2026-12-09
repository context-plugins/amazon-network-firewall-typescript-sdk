import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PortSet = {
  /** The set of port ranges. */
  definition?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portSetSchema: Schema<PortSet> = s.object<PortSet>(
  {
    definition: s.optional(s.array(s.string())),
    _keysMap: {
      definition: "Definition",
    },
  },
  { additionalProperties: s.json() },
);
