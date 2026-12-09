import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipSetReferenceSchema, type IpSetReference } from "./ip-set-reference.js";

export type ReferenceSets = {
  /** The list of IP set references. */
  ipSetReferences?: Record<string, IpSetReference>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referenceSetsSchema: Schema<ReferenceSets> = s.object<ReferenceSets>(
  {
    ipSetReferences: s.optional(
      s.record(
        s.string(),
        s.lazy(() => ipSetReferenceSchema),
      ),
    ),
    _keysMap: {
      ipSetReferences: "IPSetReferences",
    },
  },
  { additionalProperties: s.json() },
);
