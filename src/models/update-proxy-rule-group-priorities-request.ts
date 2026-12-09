import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { proxyRuleGroupPrioritySchema, type ProxyRuleGroupPriority } from "./proxy-rule-group-priority.js";

export type UpdateProxyRuleGroupPrioritiesRequest = {
  /**
   * The descriptive name of the proxy configuration. You can't change the name of a proxy
   * configuration after you create it. You must specify the ARN or the name, and you can specify
   * both.
   */
  proxyConfigurationName?: string;
  /**
   * The Amazon Resource Name (ARN) of a proxy configuration. You must specify the ARN or the name,
   * and you can specify both.
   */
  proxyConfigurationArn?: string;
  /** proxy rule group resources to update to new positions. */
  ruleGroups: ProxyRuleGroupPriority[];
  /**
   * A token used for optimistic locking. Network Firewall returns a token to your requests that
   * access the proxy configuration. The token marks the state of the proxy configuration resource
   * at the time of the request. To make changes to the proxy configuration, you provide the token
   * in your request. Network Firewall uses the token to ensure that the proxy configuration hasn't
   * changed since you last retrieved it. If it has changed, the operation fails with an
   * InvalidTokenException. If this happens, retrieve the proxy configuration again to get a current
   * copy of it with a current token. Reapply your
   */
  updateToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProxyRuleGroupPrioritiesRequestSchema: Schema<UpdateProxyRuleGroupPrioritiesRequest> =
  s.object<UpdateProxyRuleGroupPrioritiesRequest>(
    {
      proxyConfigurationName: s.optional(s.string()),
      proxyConfigurationArn: s.optional(s.string()),
      ruleGroups: s.array(s.lazy(() => proxyRuleGroupPrioritySchema)),
      updateToken: s.string(),
      _keysMap: {
        proxyConfigurationName: "ProxyConfigurationName",
        proxyConfigurationArn: "ProxyConfigurationArn",
        ruleGroups: "RuleGroups",
        updateToken: "UpdateToken",
      },
    },
    { additionalProperties: s.json() },
  );
