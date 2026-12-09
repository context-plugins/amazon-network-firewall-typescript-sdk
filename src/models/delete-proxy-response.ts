import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteProxyResponse = {
  /** The NAT Gateway the Proxy was attached to. */
  natGatewayId?: string;
  /**
   * The descriptive name of the proxy. You can't change the name of a proxy after you create it.
   */
  proxyName?: string;
  /** The Amazon Resource Name (ARN) of a proxy. */
  proxyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteProxyResponseSchema: Schema<DeleteProxyResponse> = s.object<DeleteProxyResponse>(
  {
    natGatewayId: s.optional(s.string()),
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
