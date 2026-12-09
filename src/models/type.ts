import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of Amazon Web Services KMS key to use for encryption of your Network Firewall resources.
 */
export const Type = {
  CustomerKms: "CUSTOMER_KMS",
  AwsOwnedKmsKey: "AWS_OWNED_KMS_KEY",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
