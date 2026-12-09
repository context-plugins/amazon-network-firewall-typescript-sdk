import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import { tagSchema, type Tag } from "./tag.js";
import { tlsCertificateDataSchema, type TlsCertificateData } from "./tls-certificate-data.js";
import {
  tlsInspectionConfigurationStatusSchema,
  type TlsInspectionConfigurationStatus,
} from "./tls-inspection-configuration-status.js";

export type TlsInspectionConfigurationResponse = {
  /** The Amazon Resource Name (ARN) of the TLS inspection configuration. */
  tlsInspectionConfigurationArn: string;
  /**
   * The descriptive name of the TLS inspection configuration. You can't change the name of a TLS
   * inspection configuration after you create it.
   */
  tlsInspectionConfigurationName: string;
  /**
   * A unique identifier for the TLS inspection configuration. This ID is returned in the responses
   * to create and list commands. You provide it to operations such as update and delete.
   */
  tlsInspectionConfigurationId: string;
  /**
   * Detailed information about the current status of a TLSInspectionConfiguration. You can retrieve
   * this for a TLS inspection configuration by calling DescribeTLSInspectionConfiguration and
   * providing the TLS inspection configuration name and ARN.
   */
  tlsInspectionConfigurationStatus?: TlsInspectionConfigurationStatus;
  /** A description of the TLS inspection configuration. */
  description?: string;
  /** The key:value pairs to associate with the resource. */
  tags?: Tag[];
  /** The last time that the TLS inspection configuration was changed. */
  lastModifiedTime?: Date;
  /** The number of firewall policies that use this TLS inspection configuration. */
  numberOfAssociations?: number;
  encryptionConfiguration?: EncryptionConfiguration;
  /** A list of the certificates associated with the TLS inspection configuration. */
  certificates?: TlsCertificateData[];
  certificateAuthority?: TlsCertificateData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tlsInspectionConfigurationResponseSchema: Schema<TlsInspectionConfigurationResponse> =
  s.object<TlsInspectionConfigurationResponse>(
    {
      tlsInspectionConfigurationArn: s.string(),
      tlsInspectionConfigurationName: s.string(),
      tlsInspectionConfigurationId: s.string(),
      tlsInspectionConfigurationStatus: s.optional(s.lazy(() => tlsInspectionConfigurationStatusSchema)),
      description: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      lastModifiedTime: s.optional(s.dateTime()),
      numberOfAssociations: s.optional(s.int()),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
      certificates: s.optional(s.array(s.lazy(() => tlsCertificateDataSchema))),
      certificateAuthority: s.optional(s.lazy(() => tlsCertificateDataSchema)),
      _keysMap: {
        tlsInspectionConfigurationArn: "TLSInspectionConfigurationArn",
        tlsInspectionConfigurationName: "TLSInspectionConfigurationName",
        tlsInspectionConfigurationId: "TLSInspectionConfigurationId",
        tlsInspectionConfigurationStatus: "TLSInspectionConfigurationStatus",
        description: "Description",
        tags: "Tags",
        lastModifiedTime: "LastModifiedTime",
        numberOfAssociations: "NumberOfAssociations",
        encryptionConfiguration: "EncryptionConfiguration",
        certificates: "Certificates",
        certificateAuthority: "CertificateAuthority",
      },
    },
    { additionalProperties: s.json() },
  );
