import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  proxyConfigDefaultRulePhaseActionsRequestSchema,
  type ProxyConfigDefaultRulePhaseActionsRequest,
} from "./proxy-config-default-rule-phase-actions-request.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateProxyConfigurationRequest = {
  /**
   * The descriptive name of the proxy configuration. You can't change the name of a proxy
   * configuration after you create it.
   */
  proxyConfigurationName: string;
  /** A description of the proxy configuration. */
  description?: string;
  /**
   * The proxy rule group name(s) to attach to the proxy configuration. You must specify the ARNs or
   * the names, and you can specify both.
   */
  ruleGroupNames?: string[];
  /**
   * The proxy rule group arn(s) to attach to the proxy configuration. You must specify the ARNs or
   * the names, and you can specify both.
   */
  ruleGroupArns?: string[];
  defaultRulePhaseActions: ProxyConfigDefaultRulePhaseActionsRequest;
  /** The key:value pairs to associate with the resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProxyConfigurationRequestSchema: Schema<CreateProxyConfigurationRequest> =
  s.object<CreateProxyConfigurationRequest>(
    {
      proxyConfigurationName: s.string(),
      description: s.optional(s.string()),
      ruleGroupNames: s.optional(s.array(s.string())),
      ruleGroupArns: s.optional(s.array(s.string())),
      defaultRulePhaseActions: proxyConfigDefaultRulePhaseActionsRequestSchema,
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        proxyConfigurationName: "ProxyConfigurationName",
        description: "Description",
        ruleGroupNames: "RuleGroupNames",
        ruleGroupArns: "RuleGroupArns",
        defaultRulePhaseActions: "DefaultRulePhaseActions",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
