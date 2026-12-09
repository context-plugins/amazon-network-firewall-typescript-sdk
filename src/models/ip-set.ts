import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpSet = {
  /** The list of IP addresses and address ranges, in CIDR notation. */
  definition: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipSetSchema: Schema<IpSet> = s.object<IpSet>(
  {
    definition: s.array(s.string()),
    _keysMap: {
      definition: "Definition",
    },
  },
  { additionalProperties: s.json() },
);
