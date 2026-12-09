import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import {
  tlsInspectionConfigurationSchema,
  type TlsInspectionConfiguration,
} from "./tls-inspection-configuration.js";

export type UpdateTlsInspectionConfigurationRequest = {
  /** The Amazon Resource Name (ARN) of the TLS inspection configuration. */
  tlsInspectionConfigurationArn?: string;
  /**
   * The descriptive name of the TLS inspection configuration. You can't change the name of a TLS
   * inspection configuration after you create it.
   */
  tlsInspectionConfigurationName?: string;
  tlsInspectionConfiguration: TlsInspectionConfiguration;
  /** A description of the TLS inspection configuration. */
  description?: string;
  encryptionConfiguration?: EncryptionConfiguration;
  /**
   * A token used for optimistic locking. Network Firewall returns a token to your requests that
   * access the TLS inspection configuration. The token marks the state of the TLS inspection
   * configuration resource at the time of the request. To make changes to the TLS inspection
   * configuration, you provide the token in your request. Network Firewall uses the token to ensure
   * that the TLS inspection configuration hasn't changed since you last retrieved it. If it has
   * changed, the operation fails with an InvalidTokenException. If this happens, retrieve the TLS
   * inspection configuration again to get a current
   */
  updateToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTlsInspectionConfigurationRequestSchema: Schema<UpdateTlsInspectionConfigurationRequest> =
  s.object<UpdateTlsInspectionConfigurationRequest>(
    {
      tlsInspectionConfigurationArn: s.optional(s.string()),
      tlsInspectionConfigurationName: s.optional(s.string()),
      tlsInspectionConfiguration: tlsInspectionConfigurationSchema,
      description: s.optional(s.string()),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
      updateToken: s.string(),
      _keysMap: {
        tlsInspectionConfigurationArn: "TLSInspectionConfigurationArn",
        tlsInspectionConfigurationName: "TLSInspectionConfigurationName",
        tlsInspectionConfiguration: "TLSInspectionConfiguration",
        description: "Description",
        encryptionConfiguration: "EncryptionConfiguration",
        updateToken: "UpdateToken",
      },
    },
    { additionalProperties: s.json() },
  );
