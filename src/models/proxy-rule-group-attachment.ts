import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProxyRuleGroupAttachment = {
  /**
   * The descriptive name of the proxy rule group. You can't change the name of a proxy rule group
   * after you create it.
   */
  proxyRuleGroupName?: string;
  /** Where to insert a proxy rule group in a proxy configuration. */
  insertPosition?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyRuleGroupAttachmentSchema: Schema<ProxyRuleGroupAttachment> =
  s.object<ProxyRuleGroupAttachment>(
    {
      proxyRuleGroupName: s.optional(s.string()),
      insertPosition: s.optional(s.int()),
      _keysMap: {
        proxyRuleGroupName: "ProxyRuleGroupName",
        insertPosition: "InsertPosition",
      },
    },
    { additionalProperties: s.json() },
  );
