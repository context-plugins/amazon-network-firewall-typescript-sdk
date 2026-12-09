import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createProxyRulesByRequestPhaseSchema,
  type CreateProxyRulesByRequestPhase,
} from "./create-proxy-rules-by-request-phase.js";

export type CreateProxyRulesRequest = {
  /**
   * The Amazon Resource Name (ARN) of a proxy rule group. You must specify the ARN or the name, and
   * you can specify both.
   */
  proxyRuleGroupArn?: string;
  /**
   * The descriptive name of the proxy rule group. You can't change the name of a proxy rule group
   * after you create it. You must specify the ARN or the name, and you can specify both.
   */
  proxyRuleGroupName?: string;
  rules: CreateProxyRulesByRequestPhase;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProxyRulesRequestSchema: Schema<CreateProxyRulesRequest> =
  s.object<CreateProxyRulesRequest>(
    {
      proxyRuleGroupArn: s.optional(s.string()),
      proxyRuleGroupName: s.optional(s.string()),
      rules: createProxyRulesByRequestPhaseSchema,
      _keysMap: {
        proxyRuleGroupArn: "ProxyRuleGroupArn",
        proxyRuleGroupName: "ProxyRuleGroupName",
        rules: "Rules",
      },
    },
    { additionalProperties: s.json() },
  );
