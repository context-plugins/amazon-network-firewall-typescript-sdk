import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionUpdateProxyRuleRequestSchema,
  type ActionUpdateProxyRuleRequest,
} from "./action-update-proxy-rule-request.js";
import { proxyRuleConditionSchema, type ProxyRuleCondition } from "./proxy-rule-condition.js";

export type UpdateProxyRuleRequest = {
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
   * The descriptive name of the proxy rule. You can't change the name of a proxy rule after you
   * create it.
   */
  proxyRuleName: string;
  /** A description of the proxy rule. */
  description?: string;
  /**
   * Depending on the match action, the proxy either stops the evaluation (if the action is terminal
   * - allow or deny), or continues it (if the action is alert) until it matches a rule with a
   * terminal action.
   */
  action?: ActionUpdateProxyRuleRequest;
  /**
   * Proxy rule conditions to add. Match criteria that specify what traffic attributes to examine.
   * Conditions include operators (StringEquals, StringLike) and values to match against.
   */
  addConditions?: ProxyRuleCondition[];
  /**
   * Proxy rule conditions to remove. Match criteria that specify what traffic attributes to
   * examine. Conditions include operators (StringEquals, StringLike) and values to match against.
   */
  removeConditions?: ProxyRuleCondition[];
  /**
   * A token used for optimistic locking. Network Firewall returns a token to your requests that
   * access the proxy rule. The token marks the state of the proxy rule resource at the time of the
   * request. To make changes to the proxy rule, you provide the token in your request. Network
   * Firewall uses the token to ensure that the proxy rule hasn't changed since you last retrieved
   * it. If it has changed, the operation fails with an InvalidTokenException. If this happens,
   * retrieve the proxy rule again to get a current copy of it with a current token. Reapply your
   * changes as needed, then try the operation ag
   */
  updateToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProxyRuleRequestSchema: Schema<UpdateProxyRuleRequest> = s.object<UpdateProxyRuleRequest>(
  {
    proxyRuleGroupName: s.optional(s.string()),
    proxyRuleGroupArn: s.optional(s.string()),
    proxyRuleName: s.string(),
    description: s.optional(s.string()),
    action: s.optional(s.lazy(() => actionUpdateProxyRuleRequestSchema)),
    addConditions: s.optional(s.array(s.lazy(() => proxyRuleConditionSchema))),
    removeConditions: s.optional(s.array(s.lazy(() => proxyRuleConditionSchema))),
    updateToken: s.string(),
    _keysMap: {
      proxyRuleGroupName: "ProxyRuleGroupName",
      proxyRuleGroupArn: "ProxyRuleGroupArn",
      proxyRuleName: "ProxyRuleName",
      description: "Description",
      action: "Action",
      addConditions: "AddConditions",
      removeConditions: "RemoveConditions",
      updateToken: "UpdateToken",
    },
  },
  { additionalProperties: s.json() },
);
