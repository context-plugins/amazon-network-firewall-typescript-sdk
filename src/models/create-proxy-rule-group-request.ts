import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  proxyRulesByRequestPhaseSchema,
  type ProxyRulesByRequestPhase,
} from "./proxy-rules-by-request-phase.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateProxyRuleGroupRequest = {
  /**
   * The descriptive name of the proxy rule group. You can't change the name of a proxy rule group
   * after you create it.
   */
  proxyRuleGroupName: string;
  /** A description of the proxy rule group. */
  description?: string;
  rules?: ProxyRulesByRequestPhase;
  /** The key:value pairs to associate with the resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProxyRuleGroupRequestSchema: Schema<CreateProxyRuleGroupRequest> =
  s.object<CreateProxyRuleGroupRequest>(
    {
      proxyRuleGroupName: s.string(),
      description: s.optional(s.string()),
      rules: s.optional(s.lazy(() => proxyRulesByRequestPhaseSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        proxyRuleGroupName: "ProxyRuleGroupName",
        description: "Description",
        rules: "Rules",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
