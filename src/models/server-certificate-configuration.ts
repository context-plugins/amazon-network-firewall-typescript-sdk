import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  checkCertificateRevocationStatusActionsSchema,
  type CheckCertificateRevocationStatusActions,
} from "./check-certificate-revocation-status-actions.js";
import { serverCertificateScopeSchema, type ServerCertificateScope } from "./server-certificate-scope.js";
import { serverCertificateSchema, type ServerCertificate } from "./server-certificate.js";

export type ServerCertificateConfiguration = {
  /** The list of server certificates to use for inbound SSL/TLS inspection. */
  serverCertificates?: ServerCertificate[];
  /** A list of scopes. */
  scopes?: ServerCertificateScope[];
  /**
   * The Amazon Resource Name (ARN) of the imported certificate authority (CA) certificate within
   * Certificate Manager (ACM) to use for outbound SSL/TLS inspection. The following limitations
   * apply: You can use CA certificates that you imported into ACM, but you can't generate CA
   * certificates with ACM. You can't use certificates issued by Private Certificate Authority. For
   * more information about configuring certificates for outbound inspection, see Using SSL/TLS
   * certificates with TLS inspection configurations in the Network Firewall Developer Guide. For
   * information about working with certificates in
   */
  certificateAuthorityArn?: string;
  checkCertificateRevocationStatus?: CheckCertificateRevocationStatusActions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverCertificateConfigurationSchema: Schema<ServerCertificateConfiguration> =
  s.object<ServerCertificateConfiguration>(
    {
      serverCertificates: s.optional(s.array(s.lazy(() => serverCertificateSchema))),
      scopes: s.optional(s.array(s.lazy(() => serverCertificateScopeSchema))),
      certificateAuthorityArn: s.optional(s.string()),
      checkCertificateRevocationStatus: s.optional(
        s.lazy(() => checkCertificateRevocationStatusActionsSchema),
      ),
      _keysMap: {
        serverCertificates: "ServerCertificates",
        scopes: "Scopes",
        certificateAuthorityArn: "CertificateAuthorityArn",
        checkCertificateRevocationStatus: "CheckCertificateRevocationStatus",
      },
    },
    { additionalProperties: s.json() },
  );
