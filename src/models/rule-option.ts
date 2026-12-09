import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuleOption = {
  /**
   * The keyword for the Suricata compatible rule option. You must include a sid (signature ID), and
   * can optionally include other keywords. For information about Suricata compatible keywords, see
   * Rule options in the Suricata documentation.
   */
  keyword: string;
  /**
   * The settings of the Suricata compatible rule option. Rule options have zero or more setting
   * values, and the number of possible and required settings depends on the Keyword. For more
   * information about the settings for specific options, see Rule options.
   */
  settings?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleOptionSchema: Schema<RuleOption> = s.object<RuleOption>(
  {
    keyword: s.string(),
    settings: s.optional(s.array(s.string())),
    _keysMap: {
      keyword: "Keyword",
      settings: "Settings",
    },
  },
  { additionalProperties: s.json() },
);
