import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { proxyRuleGroupSchema, type ProxyRuleGroup } from "./proxy-rule-group.js";

export type DeleteProxyRulesResponse = {
  proxyRuleGroup?: ProxyRuleGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteProxyRulesResponseSchema: Schema<DeleteProxyRulesResponse> =
  s.object<DeleteProxyRulesResponse>(
    {
      proxyRuleGroup: s.optional(s.lazy(() => proxyRuleGroupSchema)),
      _keysMap: {
        proxyRuleGroup: "ProxyRuleGroup",
      },
    },
    { additionalProperties: s.json() },
  );
