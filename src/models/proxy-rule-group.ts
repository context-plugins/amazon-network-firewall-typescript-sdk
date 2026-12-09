import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  proxyRulesByRequestPhaseSchema,
  type ProxyRulesByRequestPhase,
} from "./proxy-rules-by-request-phase.js";
import { tagSchema, type Tag } from "./tag.js";

export type ProxyRuleGroup = {
  /**
   * The descriptive name of the proxy rule group. You can't change the name of a proxy rule group
   * after you create it.
   */
  proxyRuleGroupName?: string;
  /** The Amazon Resource Name (ARN) of a proxy rule group. */
  proxyRuleGroupArn?: string;
  /** Time the Proxy Rule Group was created. */
  createTime?: Date;
  /** Time the Proxy Rule Group was deleted. */
  deleteTime?: Date;
  rules?: ProxyRulesByRequestPhase;
  /** A description of the proxy rule group. */
  description?: string;
  /** The key:value pairs to associate with the resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyRuleGroupSchema: Schema<ProxyRuleGroup> = s.object<ProxyRuleGroup>(
  {
    proxyRuleGroupName: s.optional(s.string()),
    proxyRuleGroupArn: s.optional(s.string()),
    createTime: s.optional(s.dateTime()),
    deleteTime: s.optional(s.dateTime()),
    rules: s.optional(s.lazy(() => proxyRulesByRequestPhaseSchema)),
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      proxyRuleGroupName: "ProxyRuleGroupName",
      proxyRuleGroupArn: "ProxyRuleGroupArn",
      createTime: "CreateTime",
      deleteTime: "DeleteTime",
      rules: "Rules",
      description: "Description",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
