import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProxyConfigRuleGroup = {
  /**
   * The descriptive name of the proxy rule group. You can't change the name of a proxy rule group
   * after you create it.
   */
  proxyRuleGroupName?: string;
  /** The Amazon Resource Name (ARN) of a proxy rule group. */
  proxyRuleGroupArn?: string;
  /** Proxy rule group type. */
  type?: string;
  /** Priority of the proxy rule group in the proxy configuration. */
  priority?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyConfigRuleGroupSchema: Schema<ProxyConfigRuleGroup> = s.object<ProxyConfigRuleGroup>(
  {
    proxyRuleGroupName: s.optional(s.string()),
    proxyRuleGroupArn: s.optional(s.string()),
    type: s.optional(s.string()),
    priority: s.optional(s.int()),
    _keysMap: {
      proxyRuleGroupName: "ProxyRuleGroupName",
      proxyRuleGroupArn: "ProxyRuleGroupArn",
      type: "Type",
      priority: "Priority",
    },
  },
  { additionalProperties: s.json() },
);
