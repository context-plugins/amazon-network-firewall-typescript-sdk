import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { revokedStatusActionSchema, type RevokedStatusAction } from "./revoked-status-action.js";
import { unknownStatusActionSchema, type UnknownStatusAction } from "./unknown-status-action.js";

export type CheckCertificateRevocationStatusActions = {
  /**
   * Configures how Network Firewall processes traffic when it determines that the certificate
   * presented by the server in the SSL/TLS connection has a revoked status. PASS - Allow the
   * connection to continue, and pass subsequent packets to the stateful engine for inspection. DROP
   * - Network Firewall closes the connection and drops subsequent packets for that connection.
   * REJECT - Network Firewall sends a TCP reject packet back to your client. The service closes the
   * connection and drops subsequent packets for that connection. REJECT is available only for TCP
   * traffic.
   */
  revokedStatusAction?: RevokedStatusAction;
  /**
   * Configures how Network Firewall processes traffic when it determines that the certificate
   * presented by the server in the SSL/TLS connection has an unknown status, or a status that
   * cannot be determined for any other reason, including when the service is unable to connect to
   * the OCSP and CRL endpoints for the certificate. PASS - Allow the connection to continue, and
   * pass subsequent packets to the stateful engine for inspection. DROP - Network Firewall closes
   * the connection and drops subsequent packets for that connection. REJECT - Network Firewall
   * sends a TCP reject packet back to your client. T
   */
  unknownStatusAction?: UnknownStatusAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const checkCertificateRevocationStatusActionsSchema: Schema<CheckCertificateRevocationStatusActions> =
  s.object<CheckCertificateRevocationStatusActions>(
    {
      revokedStatusAction: s.optional(s.lazy(() => revokedStatusActionSchema)),
      unknownStatusAction: s.optional(s.lazy(() => unknownStatusActionSchema)),
      _keysMap: {
        revokedStatusAction: "RevokedStatusAction",
        unknownStatusAction: "UnknownStatusAction",
      },
    },
    { additionalProperties: s.json() },
  );
