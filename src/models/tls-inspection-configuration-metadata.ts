import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TlsInspectionConfigurationMetadata = {
  /**
   * The descriptive name of the TLS inspection configuration. You can't change the name of a TLS
   * inspection configuration after you create it.
   */
  name?: string;
  /** The Amazon Resource Name (ARN) of the TLS inspection configuration. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tlsInspectionConfigurationMetadataSchema: Schema<TlsInspectionConfigurationMetadata> =
  s.object<TlsInspectionConfigurationMetadata>(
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
