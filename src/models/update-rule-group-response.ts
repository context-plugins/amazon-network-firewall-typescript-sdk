import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleGroupResponseSchema, type RuleGroupResponse } from "./rule-group-response.js";

export type UpdateRuleGroupResponse = {
  /**
   * A token used for optimistic locking. Network Firewall returns a token to your requests that
   * access the rule group. The token marks the state of the rule group resource at the time of the
   * request. To make changes to the rule group, you provide the token in your request. Network
   * Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved
   * it. If it has changed, the operation fails with an InvalidTokenException. If this happens,
   * retrieve the rule group again to get a current copy of it with a current token. Reapply your
   * changes as needed, then try the operation ag
   */
  updateToken: string;
  ruleGroupResponse: RuleGroupResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRuleGroupResponseSchema: Schema<UpdateRuleGroupResponse> =
  s.object<UpdateRuleGroupResponse>(
    {
      updateToken: s.string(),
      ruleGroupResponse: ruleGroupResponseSchema,
      _keysMap: {
        updateToken: "UpdateToken",
        ruleGroupResponse: "RuleGroupResponse",
      },
    },
    { additionalProperties: s.json() },
  );
