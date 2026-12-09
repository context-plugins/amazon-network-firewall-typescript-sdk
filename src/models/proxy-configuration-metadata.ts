import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProxyConfigurationMetadata = {
  /**
   * The descriptive name of the proxy configuration. You can't change the name of a proxy
   * configuration after you create it.
   */
  name?: string;
  /** The Amazon Resource Name (ARN) of a proxy configuration. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyConfigurationMetadataSchema: Schema<ProxyConfigurationMetadata> =
  s.object<ProxyConfigurationMetadata>(
    {
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
