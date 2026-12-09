import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { proxyRulePrioritySchema, type ProxyRulePriority } from "./proxy-rule-priority.js";
import { ruleGroupRequestPhaseSchema, type RuleGroupRequestPhase } from "./rule-group-request-phase.js";

export type UpdateProxyRulePrioritiesRequest = {
  /**
   * The descriptive name of the proxy rule group. You can't change the name of a proxy rule group
   * after you create it. You must specify the ARN or the name, and you can specify both.
   */
  proxyRuleGroupName?: string;
  /**
   * The Amazon Resource Name (ARN) of a proxy rule group. You must specify the ARN or the name, and
   * you can specify both.
   */
  proxyRuleGroupArn?: string;
  /**
   * Evaluation points in the traffic flow where rules are applied. There are three phases in a
   * traffic where the rule match is applied.
   */
  ruleGroupRequestPhase: RuleGroupRequestPhase;
  /** proxy rule resources to update to new positions. */
  rules: ProxyRulePriority[];
  /**
   * A token used for optimistic locking. Network Firewall returns a token to your requests that
   * access the proxy rule group. The token marks the state of the proxy rule group resource at the
   * time of the request. To make changes to the proxy rule group, you provide the token in your
   * request. Network Firewall uses the token to ensure that the proxy rule group hasn't changed
   * since you last retrieved it. If it has changed, the operation fails with an
   * InvalidTokenException. If this happens, retrieve the proxy rule group again to get a current
   * copy of it with a current token. Reapply your changes as nee
   */
  updateToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProxyRulePrioritiesRequestSchema: Schema<UpdateProxyRulePrioritiesRequest> =
  s.object<UpdateProxyRulePrioritiesRequest>(
    {
      proxyRuleGroupName: s.optional(s.string()),
      proxyRuleGroupArn: s.optional(s.string()),
      ruleGroupRequestPhase: ruleGroupRequestPhaseSchema,
      rules: s.array(s.lazy(() => proxyRulePrioritySchema)),
      updateToken: s.string(),
      _keysMap: {
        proxyRuleGroupName: "ProxyRuleGroupName",
        proxyRuleGroupArn: "ProxyRuleGroupArn",
        ruleGroupRequestPhase: "RuleGroupRequestPhase",
        rules: "Rules",
        updateToken: "UpdateToken",
      },
    },
    { additionalProperties: s.json() },
  );
