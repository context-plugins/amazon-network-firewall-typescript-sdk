import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteProxyRuleGroupResponse = {
  /**
   * The descriptive name of the proxy rule group. You can't change the name of a proxy rule group
   * after you create it.
   */
  proxyRuleGroupName?: string;
  /** The Amazon Resource Name (ARN) of a proxy rule group. */
  proxyRuleGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteProxyRuleGroupResponseSchema: Schema<DeleteProxyRuleGroupResponse> =
  s.object<DeleteProxyRuleGroupResponse>(
    {
      proxyRuleGroupName: s.optional(s.string()),
      proxyRuleGroupArn: s.optional(s.string()),
      _keysMap: {
        proxyRuleGroupName: "ProxyRuleGroupName",
        proxyRuleGroupArn: "ProxyRuleGroupArn",
      },
    },
    { additionalProperties: s.json() },
  );
