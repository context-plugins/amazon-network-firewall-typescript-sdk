import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { proxyRuleSchema, type ProxyRule } from "./proxy-rule.js";

export type ProxyRulesByRequestPhase = {
  /** Before domain resolution. */
  preDns?: ProxyRule[];
  /** After DNS, before request. */
  preRequest?: ProxyRule[];
  /** After receiving response. */
  postResponse?: ProxyRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyRulesByRequestPhaseSchema: Schema<ProxyRulesByRequestPhase> =
  s.object<ProxyRulesByRequestPhase>(
    {
      preDns: s.optional(s.array(s.lazy(() => proxyRuleSchema))),
      preRequest: s.optional(s.array(s.lazy(() => proxyRuleSchema))),
      postResponse: s.optional(s.array(s.lazy(() => proxyRuleSchema))),
      _keysMap: {
        preDns: "PreDNS",
        preRequest: "PreREQUEST",
        postResponse: "PostRESPONSE",
      },
    },
    { additionalProperties: s.json() },
  );
