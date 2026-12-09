import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  tlsInspectionConfigurationSchema,
  type TlsInspectionConfiguration,
} from "./tls-inspection-configuration.js";

export type CreateTlsInspectionConfigurationRequest = {
  /**
   * The descriptive name of the TLS inspection configuration. You can't change the name of a TLS
   * inspection configuration after you create it.
   */
  tlsInspectionConfigurationName: string;
  tlsInspectionConfiguration: TlsInspectionConfiguration;
  /** A description of the TLS inspection configuration. */
  description?: string;
  /** The key:value pairs to associate with the resource. */
  tags?: Tag[];
  encryptionConfiguration?: EncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTlsInspectionConfigurationRequestSchema: Schema<CreateTlsInspectionConfigurationRequest> =
  s.object<CreateTlsInspectionConfigurationRequest>(
    {
      tlsInspectionConfigurationName: s.string(),
      tlsInspectionConfiguration: tlsInspectionConfigurationSchema,
      description: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
      _keysMap: {
        tlsInspectionConfigurationName: "TLSInspectionConfigurationName",
        tlsInspectionConfiguration: "TLSInspectionConfiguration",
        description: "Description",
        tags: "Tags",
        encryptionConfiguration: "EncryptionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
