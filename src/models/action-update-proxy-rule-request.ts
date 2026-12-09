import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Depending on the match action, the proxy either stops the evaluation (if the action is terminal -
 * allow or deny), or continues it (if the action is alert) until it matches a rule with a terminal
 * action.
 */
export const ActionUpdateProxyRuleRequest = {
  Allow: "ALLOW",
  Deny: "DENY",
  Alert: "ALERT",
} as const;
export type ActionUpdateProxyRuleRequest =
  | (typeof ActionUpdateProxyRuleRequest)[keyof typeof ActionUpdateProxyRuleRequest]
  | (string & {});

export const actionUpdateProxyRuleRequestSchema: EnumSchema<ActionUpdateProxyRuleRequest> =
  s.enumOf<ActionUpdateProxyRuleRequest>(ActionUpdateProxyRuleRequest);
