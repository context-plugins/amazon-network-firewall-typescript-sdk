import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tlsInspectionConfigurationResponseSchema,
  type TlsInspectionConfigurationResponse,
} from "./tls-inspection-configuration-response.js";
import {
  tlsInspectionConfigurationSchema,
  type TlsInspectionConfiguration,
} from "./tls-inspection-configuration.js";

export type DescribeTlsInspectionConfigurationResponse = {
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
  tlsInspectionConfiguration?: TlsInspectionConfiguration;
  tlsInspectionConfigurationResponse: TlsInspectionConfigurationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTlsInspectionConfigurationResponseSchema: Schema<DescribeTlsInspectionConfigurationResponse> =
  s.object<DescribeTlsInspectionConfigurationResponse>(
    {
      updateToken: s.string(),
      tlsInspectionConfiguration: s.optional(s.lazy(() => tlsInspectionConfigurationSchema)),
      tlsInspectionConfigurationResponse: tlsInspectionConfigurationResponseSchema,
      _keysMap: {
        updateToken: "UpdateToken",
        tlsInspectionConfiguration: "TLSInspectionConfiguration",
        tlsInspectionConfigurationResponse: "TLSInspectionConfigurationResponse",
      },
    },
    { additionalProperties: s.json() },
  );
