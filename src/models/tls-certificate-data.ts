import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TlsCertificateData = {
  /** The Amazon Resource Name (ARN) of the certificate. */
  certificateArn?: string;
  /** The serial number of the certificate. */
  certificateSerial?: string;
  /** The status of the certificate. */
  status?: string;
  /**
   * Contains details about the certificate status, including information about certificate errors.
   */
  statusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tlsCertificateDataSchema: Schema<TlsCertificateData> = s.object<TlsCertificateData>(
  {
    certificateArn: s.optional(s.string()),
    certificateSerial: s.optional(s.string()),
    status: s.optional(s.string()),
    statusMessage: s.optional(s.string()),
    _keysMap: {
      certificateArn: "CertificateArn",
      certificateSerial: "CertificateSerial",
      status: "Status",
      statusMessage: "StatusMessage",
    },
  },
  { additionalProperties: s.json() },
);
