import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeTlsInspectionConfigurationRequest = {
  /**
   * The Amazon Resource Name (ARN) of the TLS inspection configuration. You must specify the ARN or
   * the name, and you can specify both.
   */
  tlsInspectionConfigurationArn?: string;
  /**
   * The descriptive name of the TLS inspection configuration. You can't change the name of a TLS
   * inspection configuration after you create it. You must specify the ARN or the name, and you can
   * specify both.
   */
  tlsInspectionConfigurationName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTlsInspectionConfigurationRequestSchema: Schema<DescribeTlsInspectionConfigurationRequest> =
  s.object<DescribeTlsInspectionConfigurationRequest>(
    {
      tlsInspectionConfigurationArn: s.optional(s.string()),
      tlsInspectionConfigurationName: s.optional(s.string()),
      _keysMap: {
        tlsInspectionConfigurationArn: "TLSInspectionConfigurationArn",
        tlsInspectionConfigurationName: "TLSInspectionConfigurationName",
      },
    },
    { additionalProperties: s.json() },
  );
