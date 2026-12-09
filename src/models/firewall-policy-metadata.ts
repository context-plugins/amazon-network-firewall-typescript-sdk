import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FirewallPolicyMetadata = {
  /**
   * The descriptive name of the firewall policy. You can't change the name of a firewall policy
   * after you create it.
   */
  name?: string;
  /** The Amazon Resource Name (ARN) of the firewall policy. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallPolicyMetadataSchema: Schema<FirewallPolicyMetadata> = s.object<FirewallPolicyMetadata>(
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
