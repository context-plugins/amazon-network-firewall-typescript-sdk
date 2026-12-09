import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to enable or disable TLS Intercept Mode. */
export const TlsInterceptMode = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type TlsInterceptMode = (typeof TlsInterceptMode)[keyof typeof TlsInterceptMode] | (string & {});

export const tlsInterceptModeSchema: EnumSchema<TlsInterceptMode> =
  s.enumOf<TlsInterceptMode>(TlsInterceptMode);
