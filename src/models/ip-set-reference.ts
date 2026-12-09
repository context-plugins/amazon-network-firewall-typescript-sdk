import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpSetReference = {
  /** The Amazon Resource Name (ARN) of the resource that you are referencing in your rule group. */
  referenceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipSetReferenceSchema: Schema<IpSetReference> = s.object<IpSetReference>(
  {
    referenceArn: s.optional(s.string()),
    _keysMap: {
      referenceArn: "ReferenceArn",
    },
  },
  { additionalProperties: s.json() },
);
