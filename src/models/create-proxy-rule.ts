import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAwsNetworkFirewallProxyRuleApiSchema,
  type ActionAwsNetworkFirewallProxyRuleApi,
} from "./action-aws-network-firewall-proxy-rule-api.js";
import { proxyRuleConditionSchema, type ProxyRuleCondition } from "./proxy-rule-condition.js";

export type CreateProxyRule = {
  /**
   * The descriptive name of the proxy rule. You can't change the name of a proxy rule after you
   * create it.
   */
  proxyRuleName?: string;
  /** A description of the proxy rule. */
  description?: string;
  /** Action to take. */
  action?: ActionAwsNetworkFirewallProxyRuleApi;
  /**
   * Match criteria that specify what traffic attributes to examine. Conditions include operators
   * (StringEquals, StringLike) and values to match against.
   */
  conditions?: ProxyRuleCondition[];
  /** Where to insert a proxy rule in a proxy rule group. */
  insertPosition?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProxyRuleSchema: Schema<CreateProxyRule> = s.object<CreateProxyRule>(
  {
    proxyRuleName: s.optional(s.string()),
    description: s.optional(s.string()),
    action: s.optional(s.lazy(() => actionAwsNetworkFirewallProxyRuleApiSchema)),
    conditions: s.optional(s.array(s.lazy(() => proxyRuleConditionSchema))),
    insertPosition: s.optional(s.int()),
    _keysMap: {
      proxyRuleName: "ProxyRuleName",
      description: "Description",
      action: "Action",
      conditions: "Conditions",
      insertPosition: "InsertPosition",
    },
  },
  { additionalProperties: s.json() },
);
