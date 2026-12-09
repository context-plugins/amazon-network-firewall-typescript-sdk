import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProxyRuleGroupMetadata = {
  /**
   * The descriptive name of the proxy rule group. You can't change the name of a proxy rule group
   * after you create it.
   */
  name?: string;
  /** The Amazon Resource Name (ARN) of a proxy rule group. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyRuleGroupMetadataSchema: Schema<ProxyRuleGroupMetadata> = s.object<ProxyRuleGroupMetadata>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
