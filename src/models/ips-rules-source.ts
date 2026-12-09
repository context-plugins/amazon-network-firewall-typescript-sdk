import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpsRulesSource = {
  /**
   * IPS engine rules, provided as a single Suricata-compatible rule string. For the rule format,
   * see Rules Format on the Suricata website.
   */
  rulesString?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipsRulesSourceSchema: Schema<IpsRulesSource> = s.object<IpsRulesSource>(
  {
    rulesString: s.optional(s.string()),
    _keysMap: {
      rulesString: "RulesString",
    },
  },
  { additionalProperties: s.json() },
);
