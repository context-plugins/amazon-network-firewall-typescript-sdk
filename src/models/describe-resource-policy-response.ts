import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeResourcePolicyResponse = {
  /** The IAM policy for the resource. */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeResourcePolicyResponseSchema: Schema<DescribeResourcePolicyResponse> =
  s.object<DescribeResourcePolicyResponse>(
    {
      policy: s.optional(s.string()),
      _keysMap: {
        policy: "Policy",
      },
    },
    { additionalProperties: s.json() },
  );
