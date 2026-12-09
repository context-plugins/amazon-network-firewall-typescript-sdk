import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { proxyRuleConditionSchema, type ProxyRuleCondition } from "./proxy-rule-condition.js";
import { proxyRuleSchema, type ProxyRule } from "./proxy-rule.js";

export type UpdateProxyRuleResponse = {
  proxyRule?: ProxyRule;
  /** Proxy rule conditions removed from the rule. */
  removedConditions?: ProxyRuleCondition[];
  /**
   * A token used for optimistic locking. Network Firewall returns a token to your requests that
   * access the proxy rule. The token marks the state of the proxy rule resource at the time of the
   * request. To make changes to the proxy rule, you provide the token in your request. Network
   * Firewall uses the token to ensure that the proxy rule hasn't changed since you last retrieved
   * it. If it has changed, the operation fails with an InvalidTokenException. If this happens,
   * retrieve the proxy rule again to get a current copy of it with a current token. Reapply your
   * changes as needed, then try the operation ag
   */
  updateToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProxyRuleResponseSchema: Schema<UpdateProxyRuleResponse> =
  s.object<UpdateProxyRuleResponse>(
    {
      proxyRule: s.optional(s.lazy(() => proxyRuleSchema)),
      removedConditions: s.optional(s.array(s.lazy(() => proxyRuleConditionSchema))),
      updateToken: s.optional(s.string()),
      _keysMap: {
        proxyRule: "ProxyRule",
        removedConditions: "RemovedConditions",
        updateToken: "UpdateToken",
      },
    },
    { additionalProperties: s.json() },
  );
