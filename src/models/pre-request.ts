import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** After DNS, before request. */
export const PreRequest = {
  Allow: "ALLOW",
  Deny: "DENY",
  Alert: "ALERT",
} as const;
export type PreRequest = (typeof PreRequest)[keyof typeof PreRequest] | (string & {});

export const preRequestSchema: EnumSchema<PreRequest> = s.enumOf<PreRequest>(PreRequest);
