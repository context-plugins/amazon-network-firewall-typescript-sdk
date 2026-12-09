import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Before domain resolution. */
export const PreDns = {
  Allow: "ALLOW",
  Deny: "DENY",
  Alert: "ALERT",
} as const;
export type PreDns = (typeof PreDns)[keyof typeof PreDns] | (string & {});

export const preDnsSchema: EnumSchema<PreDns> = s.enumOf<PreDns>(PreDns);
