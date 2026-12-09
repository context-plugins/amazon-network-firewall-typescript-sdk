import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Dimension = {
  /** The value to use in the custom metric dimension. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dimensionSchema: Schema<Dimension> = s.object<Dimension>(
  {
    value: s.string(),
    _keysMap: {
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
