import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tlsInspectionConfigurationResponseSchema,
  type TlsInspectionConfigurationResponse,
} from "./tls-inspection-configuration-response.js";

export type CreateTlsInspectionConfigurationResponse = {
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
  tlsInspectionConfigurationResponse: TlsInspectionConfigurationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTlsInspectionConfigurationResponseSchema: Schema<CreateTlsInspectionConfigurationResponse> =
  s.object<CreateTlsInspectionConfigurationResponse>(
    {
      updateToken: s.string(),
      tlsInspectionConfigurationResponse: tlsInspectionConfigurationResponseSchema,
      _keysMap: {
        updateToken: "UpdateToken",
        tlsInspectionConfigurationResponse: "TLSInspectionConfigurationResponse",
      },
    },
    { additionalProperties: s.json() },
  );
