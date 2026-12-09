import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { publishMetricActionSchema, type PublishMetricAction } from "./publish-metric-action.js";

export type ActionDefinition = {
  publishMetricAction?: PublishMetricAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDefinitionSchema: Schema<ActionDefinition> = s.object<ActionDefinition>(
  {
    publishMetricAction: s.optional(s.lazy(() => publishMetricActionSchema)),
    _keysMap: {
      publishMetricAction: "PublishMetricAction",
    },
  },
  { additionalProperties: s.json() },
);
