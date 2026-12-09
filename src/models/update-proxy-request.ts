import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listenerPropertyRequestSchema, type ListenerPropertyRequest } from "./listener-property-request.js";
import {
  tlsInterceptPropertiesRequestSchema,
  type TlsInterceptPropertiesRequest,
} from "./tls-intercept-properties-request.js";

export type UpdateProxyRequest = {
  /** The NAT Gateway the proxy is attached to. */
  natGatewayId: string;
  /**
   * The descriptive name of the proxy. You can't change the name of a proxy after you create it.
   * You must specify the ARN or the name, and you can specify both.
   */
  proxyName?: string;
  /**
   * The Amazon Resource Name (ARN) of a proxy. You must specify the ARN or the name, and you can
   * specify both.
   */
  proxyArn?: string;
  /** Listener properties for HTTP and HTTPS traffic to add. */
  listenerPropertiesToAdd?: ListenerPropertyRequest[];
  /** Listener properties for HTTP and HTTPS traffic to remove. */
  listenerPropertiesToRemove?: ListenerPropertyRequest[];
  tlsInterceptProperties?: TlsInterceptPropertiesRequest;
  /**
   * A token used for optimistic locking. Network Firewall returns a token to your requests that
   * access the proxy. The token marks the state of the proxy resource at the time of the request.
   * To make changes to the proxy, you provide the token in your request. Network Firewall uses the
   * token to ensure that the proxy hasn't changed since you last retrieved it. If it has changed,
   * the operation fails with an InvalidTokenException. If this happens, retrieve the proxy again to
   * get a current copy of it with a current token. Reapply your changes as needed, then try the
   * operation again using the new token.
   */
  updateToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProxyRequestSchema: Schema<UpdateProxyRequest> = s.object<UpdateProxyRequest>(
  {
    natGatewayId: s.string(),
    proxyName: s.optional(s.string()),
    proxyArn: s.optional(s.string()),
    listenerPropertiesToAdd: s.optional(s.array(s.lazy(() => listenerPropertyRequestSchema))),
    listenerPropertiesToRemove: s.optional(s.array(s.lazy(() => listenerPropertyRequestSchema))),
    tlsInterceptProperties: s.optional(s.lazy(() => tlsInterceptPropertiesRequestSchema)),
    updateToken: s.string(),
    _keysMap: {
      natGatewayId: "NatGatewayId",
      proxyName: "ProxyName",
      proxyArn: "ProxyArn",
      listenerPropertiesToAdd: "ListenerPropertiesToAdd",
      listenerPropertiesToRemove: "ListenerPropertiesToRemove",
      tlsInterceptProperties: "TlsInterceptProperties",
      updateToken: "UpdateToken",
    },
  },
  { additionalProperties: s.json() },
);
