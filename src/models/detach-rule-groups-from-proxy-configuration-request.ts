import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetachRuleGroupsFromProxyConfigurationRequest = {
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
  /** The proxy rule group names to detach from the proxy configuration */
  ruleGroupNames?: string[];
  /** The proxy rule group arns to detach from the proxy configuration */
  ruleGroupArns?: string[];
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

export const detachRuleGroupsFromProxyConfigurationRequestSchema: Schema<DetachRuleGroupsFromProxyConfigurationRequest> =
  s.object<DetachRuleGroupsFromProxyConfigurationRequest>(
    {
      proxyConfigurationName: s.optional(s.string()),
      proxyConfigurationArn: s.optional(s.string()),
      ruleGroupNames: s.optional(s.array(s.string())),
      ruleGroupArns: s.optional(s.array(s.string())),
      updateToken: s.string(),
      _keysMap: {
        proxyConfigurationName: "ProxyConfigurationName",
        proxyConfigurationArn: "ProxyConfigurationArn",
        ruleGroupNames: "RuleGroupNames",
        ruleGroupArns: "RuleGroupArns",
        updateToken: "UpdateToken",
      },
    },
    { additionalProperties: s.json() },
  );
