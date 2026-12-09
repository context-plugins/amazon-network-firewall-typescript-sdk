import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createProxyRuleSchema, type CreateProxyRule } from "./create-proxy-rule.js";

export type CreateProxyRulesByRequestPhase = {
  /** Before domain resolution. */
  preDns?: CreateProxyRule[];
  /** After DNS, before request. */
  preRequest?: CreateProxyRule[];
  /** After receiving response. */
  postResponse?: CreateProxyRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProxyRulesByRequestPhaseSchema: Schema<CreateProxyRulesByRequestPhase> =
  s.object<CreateProxyRulesByRequestPhase>(
    {
      preDns: s.optional(s.array(s.lazy(() => createProxyRuleSchema))),
      preRequest: s.optional(s.array(s.lazy(() => createProxyRuleSchema))),
      postResponse: s.optional(s.array(s.lazy(() => createProxyRuleSchema))),
      _keysMap: {
        preDns: "PreDNS",
        preRequest: "PreREQUEST",
        postResponse: "PostRESPONSE",
      },
    },
    { additionalProperties: s.json() },
  );
