import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerAssociationSummary = {
  /** The Amazon Resource Name (ARN) of the container association. */
  arn?: string;
  /** The descriptive name of the container association. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerAssociationSummarySchema: Schema<ContainerAssociationSummary> =
  s.object<ContainerAssociationSummary>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
