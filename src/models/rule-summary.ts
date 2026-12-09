import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuleSummary = {
  /** The unique identifier (Signature ID) of the Suricata rule. */
  sid?: string;
  /** The contents taken from the rule's msg field. */
  msg?: string;
  /** The contents of the rule's metadata. */
  metadata?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleSummarySchema: Schema<RuleSummary> = s.object<RuleSummary>(
  {
    sid: s.optional(s.string()),
    msg: s.optional(s.string()),
    metadata: s.optional(s.string()),
    _keysMap: {
      sid: "SID",
      msg: "Msg",
      metadata: "Metadata",
    },
  },
  { additionalProperties: s.json() },
);
