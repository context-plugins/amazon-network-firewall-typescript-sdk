import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServerCertificate = {
  /**
   * The Amazon Resource Name (ARN) of the Certificate Manager SSL/TLS server certificate that's
   * used for inbound SSL/TLS inspection.
   */
  resourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverCertificateSchema: Schema<ServerCertificate> = s.object<ServerCertificate>(
  {
    resourceArn: s.optional(s.string()),
    _keysMap: {
      resourceArn: "ResourceArn",
    },
  },
  { additionalProperties: s.json() },
);
