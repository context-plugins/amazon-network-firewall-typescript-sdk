import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  proxyConfigDefaultRulePhaseActionsRequestSchema,
  type ProxyConfigDefaultRulePhaseActionsRequest,
} from "./proxy-config-default-rule-phase-actions-request.js";
import { proxyConfigRuleGroupSchema, type ProxyConfigRuleGroup } from "./proxy-config-rule-group.js";
import { tagSchema, type Tag } from "./tag.js";

export type ProxyConfiguration = {
  /**
   * The descriptive name of the proxy configuration. You can't change the name of a proxy
   * configuration after you create it.
   */
  proxyConfigurationName?: string;
  /** The Amazon Resource Name (ARN) of a proxy configuration. */
  proxyConfigurationArn?: string;
  /** A description of the proxy configuration. */
  description?: string;
  /** Time the Proxy Configuration was created. */
  createTime?: Date;
  /** Time the Proxy Configuration was deleted. */
  deleteTime?: Date;
  /** Proxy rule groups within the proxy configuration. */
  ruleGroups?: ProxyConfigRuleGroup[];
  defaultRulePhaseActions?: ProxyConfigDefaultRulePhaseActionsRequest;
  /** The key:value pairs to associate with the resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyConfigurationSchema: Schema<ProxyConfiguration> = s.object<ProxyConfiguration>(
  {
    proxyConfigurationName: s.optional(s.string()),
    proxyConfigurationArn: s.optional(s.string()),
    description: s.optional(s.string()),
    createTime: s.optional(s.dateTime()),
    deleteTime: s.optional(s.dateTime()),
    ruleGroups: s.optional(s.array(s.lazy(() => proxyConfigRuleGroupSchema))),
    defaultRulePhaseActions: s.optional(s.lazy(() => proxyConfigDefaultRulePhaseActionsRequestSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      proxyConfigurationName: "ProxyConfigurationName",
      proxyConfigurationArn: "ProxyConfigurationArn",
      description: "Description",
      createTime: "CreateTime",
      deleteTime: "DeleteTime",
      ruleGroups: "RuleGroups",
      defaultRulePhaseActions: "DefaultRulePhaseActions",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
