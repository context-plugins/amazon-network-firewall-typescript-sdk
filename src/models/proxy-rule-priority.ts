import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProxyRulePriority = {
  /**
   * The descriptive name of the proxy rule. You can't change the name of a proxy rule after you
   * create it.
   */
  proxyRuleName?: string;
  /** Where to move a proxy rule in a proxy rule group. */
  newPosition?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyRulePrioritySchema: Schema<ProxyRulePriority> = s.object<ProxyRulePriority>(
  {
    proxyRuleName: s.optional(s.string()),
    newPosition: s.optional(s.int()),
    _keysMap: {
      proxyRuleName: "ProxyRuleName",
      newPosition: "NewPosition",
    },
  },
  { additionalProperties: s.json() },
);
