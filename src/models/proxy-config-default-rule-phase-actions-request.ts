import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { postResponseSchema, type PostResponse } from "./post-response.js";
import { preDnsSchema, type PreDns } from "./pre-dns.js";
import { preRequestSchema, type PreRequest } from "./pre-request.js";

export type ProxyConfigDefaultRulePhaseActionsRequest = {
  /** Before domain resolution. */
  preDns?: PreDns;
  /** After DNS, before request. */
  preRequest?: PreRequest;
  /** After receiving response. */
  postResponse?: PostResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyConfigDefaultRulePhaseActionsRequestSchema: Schema<ProxyConfigDefaultRulePhaseActionsRequest> =
  s.object<ProxyConfigDefaultRulePhaseActionsRequest>(
    {
      preDns: s.optional(s.lazy(() => preDnsSchema)),
      preRequest: s.optional(s.lazy(() => preRequestSchema)),
      postResponse: s.optional(s.lazy(() => postResponseSchema)),
      _keysMap: {
        preDns: "PreDNS",
        preRequest: "PreREQUEST",
        postResponse: "PostRESPONSE",
      },
    },
    { additionalProperties: s.json() },
  );
