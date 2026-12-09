import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listenerPropertyRequestSchema, type ListenerPropertyRequest } from "./listener-property-request.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  tlsInterceptPropertiesRequestSchema,
  type TlsInterceptPropertiesRequest,
} from "./tls-intercept-properties-request.js";

export type CreateProxyRequest = {
  /**
   * The descriptive name of the proxy. You can't change the name of a proxy after you create it.
   */
  proxyName: string;
  /** A unique identifier for the NAT gateway to use with proxy resources. */
  natGatewayId: string;
  /**
   * The descriptive name of the proxy configuration. You can't change the name of a proxy
   * configuration after you create it. You must specify the ARN or the name, and you can specify
   * both.
   */
  proxyConfigurationName?: string;
  /**
   * The Amazon Resource Name (ARN) of a proxy configuration. You must specify the ARN or the name,
   * and you can specify both.
   */
  proxyConfigurationArn?: string;
  /** Listener properties for HTTP and HTTPS traffic. */
  listenerProperties?: ListenerPropertyRequest[];
  tlsInterceptProperties: TlsInterceptPropertiesRequest;
  /** The key:value pairs to associate with the resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProxyRequestSchema: Schema<CreateProxyRequest> = s.object<CreateProxyRequest>(
  {
    proxyName: s.string(),
    natGatewayId: s.string(),
    proxyConfigurationName: s.optional(s.string()),
    proxyConfigurationArn: s.optional(s.string()),
    listenerProperties: s.optional(s.array(s.lazy(() => listenerPropertyRequestSchema))),
    tlsInterceptProperties: tlsInterceptPropertiesRequestSchema,
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      proxyName: "ProxyName",
      natGatewayId: "NatGatewayId",
      proxyConfigurationName: "ProxyConfigurationName",
      proxyConfigurationArn: "ProxyConfigurationArn",
      listenerProperties: "ListenerProperties",
      tlsInterceptProperties: "TlsInterceptProperties",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
