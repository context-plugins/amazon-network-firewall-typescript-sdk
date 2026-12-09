import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { proxySchema, type Proxy } from "./proxy.js";

export type CreateProxyResponse = {
  proxy?: Proxy;
  /**
   * A token used for optimistic locking. Network Firewall returns a token to your requests that
   * access the proxy. The token marks the state of the proxy resource at the time of the request.
   * To make changes to the proxy, you provide the token in your request. Network Firewall uses the
   * token to ensure that the proxy hasn't changed since you last retrieved it. If it has changed,
   * the operation fails with an InvalidTokenException. If this happens, retrieve the proxy again to
   * get a current copy of it with a current token. Reapply your changes as needed, then try the
   * operation again using the new token.
   */
  updateToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProxyResponseSchema: Schema<CreateProxyResponse> = s.object<CreateProxyResponse>(
  {
    proxy: s.optional(s.lazy(() => proxySchema)),
    updateToken: s.optional(s.string()),
    _keysMap: {
      proxy: "Proxy",
      updateToken: "UpdateToken",
    },
  },
  { additionalProperties: s.json() },
);
