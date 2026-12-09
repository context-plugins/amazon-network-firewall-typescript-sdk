import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowFilterSchema, type FlowFilter } from "./flow-filter.js";

export type FlowOperation = {
  /**
   * The reqested FlowOperation ignores flows with an age (in seconds) lower than
   * MinimumFlowAgeInSeconds. You provide this for start commands.
   */
  minimumFlowAgeInSeconds?: number;
  /**
   * Defines the scope a flow operation. You can use up to 20 filters to configure a single flow
   * operation.
   */
  flowFilters?: FlowFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowOperationSchema: Schema<FlowOperation> = s.object<FlowOperation>(
  {
    minimumFlowAgeInSeconds: s.optional(s.int()),
    flowFilters: s.optional(s.array(s.lazy(() => flowFilterSchema))),
    _keysMap: {
      minimumFlowAgeInSeconds: "MinimumFlowAgeInSeconds",
      flowFilters: "FlowFilters",
    },
  },
  { additionalProperties: s.json() },
);
