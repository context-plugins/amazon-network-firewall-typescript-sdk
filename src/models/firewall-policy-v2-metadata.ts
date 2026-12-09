import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FirewallPolicyV2Metadata = {
  /**
   * The descriptive name of the Next Generation policy. You can't change the name of a firewall
   * policy after you create it.
   */
  name?: string;
  /** The Amazon Resource Name (ARN) of the Next Generation policy. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallPolicyV2MetadataSchema: Schema<FirewallPolicyV2Metadata> =
  s.object<FirewallPolicyV2Metadata>(
    {
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
