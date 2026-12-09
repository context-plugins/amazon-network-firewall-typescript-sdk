import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PortRange = {
  /**
   * The lower limit of the port range. This must be less than or equal to the ToPort specification.
   */
  fromPort: number;
  /**
   * The upper limit of the port range. This must be greater than or equal to the FromPort
   * specification.
   */
  toPort: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portRangeSchema: Schema<PortRange> = s.object<PortRange>(
  {
    fromPort: s.int(),
    toPort: s.int(),
    _keysMap: {
      fromPort: "FromPort",
      toPort: "ToPort",
    },
  },
  { additionalProperties: s.json() },
);
