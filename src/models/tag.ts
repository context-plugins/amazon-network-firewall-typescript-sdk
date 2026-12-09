import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tag = {
  /**
   * The part of the key:value pair that defines a tag. You can use a tag key to describe a category
   * of information, such as "customer." Tag keys are case-sensitive.
   */
  key: string;
  /**
   * The part of the key:value pair that defines a tag. You can use a tag value to describe a
   * specific value within a category, such as "companyA" or "companyB." Tag values are
   * case-sensitive.
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagSchema: Schema<Tag> = s.object<Tag>(
  {
    key: s.string(),
    value: s.string(),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
