import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProxyRuleGroupPriority = {
  /**
   * The descriptive name of the proxy rule group. You can't change the name of a proxy rule group
   * after you create it.
   */
  proxyRuleGroupName?: string;
  /** Where to move a proxy rule group in a proxy configuration. */
  newPosition?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyRuleGroupPrioritySchema: Schema<ProxyRuleGroupPriority> = s.object<ProxyRuleGroupPriority>(
  {
    proxyRuleGroupName: s.optional(s.string()),
    newPosition: s.optional(s.int()),
    _keysMap: {
      proxyRuleGroupName: "ProxyRuleGroupName",
      newPosition: "NewPosition",
    },
  },
  { additionalProperties: s.json() },
);
