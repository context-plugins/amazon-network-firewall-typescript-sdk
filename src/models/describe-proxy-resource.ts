import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listenerPropertySchema, type ListenerProperty } from "./listener-property.js";
import { proxyModifyStateSchema, type ProxyModifyState } from "./proxy-modify-state.js";
import { proxyStateSchema, type ProxyState } from "./proxy-state.js";
import { tagSchema, type Tag } from "./tag.js";
import { tlsInterceptPropertiesSchema, type TlsInterceptProperties } from "./tls-intercept-properties.js";

export type DescribeProxyResource = {
  /**
   * The descriptive name of the proxy. You can't change the name of a proxy after you create it.
   */
  proxyName?: string;
  /** The Amazon Resource Name (ARN) of a proxy. */
  proxyArn?: string;
  /**
   * The descriptive name of the proxy configuration. You can't change the name of a proxy
   * configuration after you create it.
   */
  proxyConfigurationName?: string;
  /** The Amazon Resource Name (ARN) of a proxy configuration. */
  proxyConfigurationArn?: string;
  /** The NAT Gateway for the proxy. */
  natGatewayId?: string;
  /** Current attachment/detachment status of the Proxy. */
  proxyState?: ProxyState;
  /** Current modification status of the Proxy. */
  proxyModifyState?: ProxyModifyState;
  /** Listener properties for HTTP and HTTPS traffic. */
  listenerProperties?: ListenerProperty[];
  tlsInterceptProperties?: TlsInterceptProperties;
  /** The service endpoint created in the VPC. */
  vpcEndpointServiceName?: string;
  /** The private DNS name of the Proxy. */
  privateDnsName?: string;
  /** Time the Proxy was created. */
  createTime?: Date;
  /** Time the Proxy was deleted. */
  deleteTime?: Date;
  /** Time the Proxy was updated. */
  updateTime?: Date;
  /** Failure code for cases when the Proxy fails to attach or update. */
  failureCode?: string;
  /** Failure message for cases when the Proxy fails to attach or update. */
  failureMessage?: string;
  /** The key:value pairs to associate with the resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeProxyResourceSchema: Schema<DescribeProxyResource> = s.object<DescribeProxyResource>(
  {
    proxyName: s.optional(s.string()),
    proxyArn: s.optional(s.string()),
    proxyConfigurationName: s.optional(s.string()),
    proxyConfigurationArn: s.optional(s.string()),
    natGatewayId: s.optional(s.string()),
    proxyState: s.optional(s.lazy(() => proxyStateSchema)),
    proxyModifyState: s.optional(s.lazy(() => proxyModifyStateSchema)),
    listenerProperties: s.optional(s.array(s.lazy(() => listenerPropertySchema))),
    tlsInterceptProperties: s.optional(s.lazy(() => tlsInterceptPropertiesSchema)),
    vpcEndpointServiceName: s.optional(s.string()),
    privateDnsName: s.optional(s.string()),
    createTime: s.optional(s.dateTime()),
    deleteTime: s.optional(s.dateTime()),
    updateTime: s.optional(s.dateTime()),
    failureCode: s.optional(s.string()),
    failureMessage: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      proxyName: "ProxyName",
      proxyArn: "ProxyArn",
      proxyConfigurationName: "ProxyConfigurationName",
      proxyConfigurationArn: "ProxyConfigurationArn",
      natGatewayId: "NatGatewayId",
      proxyState: "ProxyState",
      proxyModifyState: "ProxyModifyState",
      listenerProperties: "ListenerProperties",
      tlsInterceptProperties: "TlsInterceptProperties",
      vpcEndpointServiceName: "VpcEndpointServiceName",
      privateDnsName: "PrivateDNSName",
      createTime: "CreateTime",
      deleteTime: "DeleteTime",
      updateTime: "UpdateTime",
      failureCode: "FailureCode",
      failureMessage: "FailureMessage",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
