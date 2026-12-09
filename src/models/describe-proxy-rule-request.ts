import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeProxyRuleRequest = {
  /**
   * The descriptive name of the proxy rule. You can't change the name of a proxy rule after you
   * create it.
   */
  proxyRuleName: string;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeProxyRuleRequestSchema: Schema<DescribeProxyRuleRequest> =
  s.object<DescribeProxyRuleRequest>(
    {
      proxyRuleName: s.string(),
      proxyRuleGroupName: s.optional(s.string()),
      proxyRuleGroupArn: s.optional(s.string()),
      _keysMap: {
        proxyRuleName: "ProxyRuleName",
        proxyRuleGroupName: "ProxyRuleGroupName",
        proxyRuleGroupArn: "ProxyRuleGroupArn",
      },
    },
    { additionalProperties: s.json() },
  );
