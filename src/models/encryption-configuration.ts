import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type EncryptionConfiguration = {
  /**
   * The ID of the Amazon Web Services Key Management Service (KMS) customer managed key. You can
   * use any of the key identifiers that KMS supports, unless you're using a key that's managed by
   * another account. If you're using a key managed by another account, then specify the key ARN.
   * For more information, see Key ID in the Amazon Web Services KMS Developer Guide.
   */
  keyId?: string;
  /**
   * The type of Amazon Web Services KMS key to use for encryption of your Network Firewall
   * resources.
   */
  type: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionConfigurationSchema: Schema<EncryptionConfiguration> =
  s.object<EncryptionConfiguration>(
    {
      keyId: s.optional(s.string()),
      type: typeSchema,
      _keysMap: {
        keyId: "KeyId",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
