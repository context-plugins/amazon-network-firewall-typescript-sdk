import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** After receiving response. */
export const PostResponse = {
  Allow: "ALLOW",
  Deny: "DENY",
  Alert: "ALERT",
} as const;
export type PostResponse = (typeof PostResponse)[keyof typeof PostResponse] | (string & {});

export const postResponseSchema: EnumSchema<PostResponse> = s.enumOf<PostResponse>(PostResponse);
