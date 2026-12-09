import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serverCertificateConfigurationSchema,
  type ServerCertificateConfiguration,
} from "./server-certificate-configuration.js";

export type TlsInspectionConfiguration = {
  /** Lists the server certificate configurations that are associated with the TLS configuration. */
  serverCertificateConfigurations?: ServerCertificateConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tlsInspectionConfigurationSchema: Schema<TlsInspectionConfiguration> =
  s.object<TlsInspectionConfiguration>(
    {
      serverCertificateConfigurations: s.optional(
        s.array(s.lazy(() => serverCertificateConfigurationSchema)),
      ),
      _keysMap: {
        serverCertificateConfigurations: "ServerCertificateConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
