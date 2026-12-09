import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProxyRuleGroupPriorityResult = {
  /**
   * The descriptive name of the proxy rule group. You can't change the name of a proxy rule group
   * after you create it.
   */
  proxyRuleGroupName?: string;
  /** Priority of the proxy rule group in the proxy configuration. */
  priority?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyRuleGroupPriorityResultSchema: Schema<ProxyRuleGroupPriorityResult> =
  s.object<ProxyRuleGroupPriorityResult>(
    {
      proxyRuleGroupName: s.optional(s.string()),
      priority: s.optional(s.int()),
      _keysMap: {
        proxyRuleGroupName: "ProxyRuleGroupName",
        priority: "Priority",
      },
    },
    { additionalProperties: s.json() },
  );
