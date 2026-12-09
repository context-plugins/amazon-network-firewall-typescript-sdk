import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { proxyRuleGroupSchema, type ProxyRuleGroup } from "./proxy-rule-group.js";

export type DescribeProxyRuleGroupResponse = {
  proxyRuleGroup?: ProxyRuleGroup;
  /**
   * A token used for optimistic locking. Network Firewall returns a token to your requests that
   * access the proxy rule group. The token marks the state of the proxy rule group resource at the
   * time of the request. To make changes to the proxy rule group, you provide the token in your
   * request. Network Firewall uses the token to ensure that the proxy rule group hasn't changed
   * since you last retrieved it. If it has changed, the operation fails with an
   * InvalidTokenException. If this happens, retrieve the proxy rule group again to get a current
   * copy of it with a current token. Reapply your changes as nee
   */
  updateToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeProxyRuleGroupResponseSchema: Schema<DescribeProxyRuleGroupResponse> =
  s.object<DescribeProxyRuleGroupResponse>(
    {
      proxyRuleGroup: s.optional(s.lazy(() => proxyRuleGroupSchema)),
      updateToken: s.optional(s.string()),
      _keysMap: {
        proxyRuleGroup: "ProxyRuleGroup",
        updateToken: "UpdateToken",
      },
    },
    { additionalProperties: s.json() },
  );
