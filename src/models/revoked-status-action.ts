import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Configures how Network Firewall processes traffic when it determines that the certificate
 * presented by the server in the SSL/TLS connection has a revoked status. PASS - Allow the
 * connection to continue, and pass subsequent packets to the stateful engine for inspection. DROP -
 * Network Firewall closes the connection and drops subsequent packets for that connection. REJECT -
 * Network Firewall sends a TCP reject packet back to your client. The service closes the connection
 * and drops subsequent packets for that connection. REJECT is available only for TCP traffic.
 */
export const RevokedStatusAction = {
  Pass: "PASS",
  Drop: "DROP",
  Reject: "REJECT",
} as const;
export type RevokedStatusAction =
  | (typeof RevokedStatusAction)[keyof typeof RevokedStatusAction]
  | (string & {});

export const revokedStatusActionSchema: EnumSchema<RevokedStatusAction> =
  s.enumOf<RevokedStatusAction>(RevokedStatusAction);
