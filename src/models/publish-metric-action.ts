import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionSchema, type Dimension } from "./dimension.js";

export type PublishMetricAction = {
  dimensions: Dimension[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publishMetricActionSchema: Schema<PublishMetricAction> = s.object<PublishMetricAction>(
  {
    dimensions: s.array(s.lazy(() => dimensionSchema)),
    _keysMap: {
      dimensions: "Dimensions",
    },
  },
  { additionalProperties: s.json() },
);
