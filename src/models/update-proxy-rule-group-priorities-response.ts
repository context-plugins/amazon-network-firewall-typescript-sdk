import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  proxyRuleGroupPriorityResultSchema,
  type ProxyRuleGroupPriorityResult,
} from "./proxy-rule-group-priority-result.js";

export type UpdateProxyRuleGroupPrioritiesResponse = {
  /** The updated proxy rule group hierarchy that reflects the updates from the request. */
  proxyRuleGroups?: ProxyRuleGroupPriorityResult[];
  /**
   * A token used for optimistic locking. Network Firewall returns a token to your requests that
   * access the proxy configuration. The token marks the state of the proxy configuration resource
   * at the time of the request. To make changes to the proxy configuration, you provide the token
   * in your request. Network Firewall uses the token to ensure that the proxy configuration hasn't
   * changed since you last retrieved it. If it has changed, the operation fails with an
   * InvalidTokenException. If this happens, retrieve the proxy configuration again to get a current
   * copy of it with a current token. Reapply your
   */
  updateToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProxyRuleGroupPrioritiesResponseSchema: Schema<UpdateProxyRuleGroupPrioritiesResponse> =
  s.object<UpdateProxyRuleGroupPrioritiesResponse>(
    {
      proxyRuleGroups: s.optional(s.array(s.lazy(() => proxyRuleGroupPriorityResultSchema))),
      updateToken: s.optional(s.string()),
      _keysMap: {
        proxyRuleGroups: "ProxyRuleGroups",
        updateToken: "UpdateToken",
      },
    },
    { additionalProperties: s.json() },
  );
