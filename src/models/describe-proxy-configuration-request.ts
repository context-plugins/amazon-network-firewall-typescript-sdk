import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeProxyConfigurationRequest = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeProxyConfigurationRequestSchema: Schema<DescribeProxyConfigurationRequest> =
  s.object<DescribeProxyConfigurationRequest>(
    {
      proxyConfigurationName: s.optional(s.string()),
      proxyConfigurationArn: s.optional(s.string()),
      _keysMap: {
        proxyConfigurationName: "ProxyConfigurationName",
        proxyConfigurationArn: "ProxyConfigurationArn",
      },
    },
    { additionalProperties: s.json() },
  );
