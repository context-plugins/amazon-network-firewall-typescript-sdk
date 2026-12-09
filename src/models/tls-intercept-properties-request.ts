import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tlsInterceptModeSchema, type TlsInterceptMode } from "./tls-intercept-mode.js";

export type TlsInterceptPropertiesRequest = {
  /**
   * Private Certificate Authority (PCA) used to issue private TLS certificates so that the proxy
   * can present PCA-signed certificates which applications trust through the same root,
   * establishing a secure and consistent trust model for encrypted communication.
   */
  pcaArn?: string;
  /** Specifies whether to enable or disable TLS Intercept Mode. */
  tlsInterceptMode?: TlsInterceptMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tlsInterceptPropertiesRequestSchema: Schema<TlsInterceptPropertiesRequest> =
  s.object<TlsInterceptPropertiesRequest>(
    {
      pcaArn: s.optional(s.string()),
      tlsInterceptMode: s.optional(s.lazy(() => tlsInterceptModeSchema)),
      _keysMap: {
        pcaArn: "PcaArn",
        tlsInterceptMode: "TlsInterceptMode",
      },
    },
    { additionalProperties: s.json() },
  );
