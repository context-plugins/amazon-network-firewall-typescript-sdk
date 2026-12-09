import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteProxyRequest = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteProxyRequestSchema: Schema<DeleteProxyRequest> = s.object<DeleteProxyRequest>(
  {
    natGatewayId: s.string(),
    proxyName: s.optional(s.string()),
    proxyArn: s.optional(s.string()),
    _keysMap: {
      natGatewayId: "NatGatewayId",
      proxyName: "ProxyName",
      proxyArn: "ProxyArn",
    },
  },
  { additionalProperties: s.json() },
);
