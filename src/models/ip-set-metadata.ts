import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpSetMetadata = {
  /**
   * Describes the total number of CIDR blocks currently in use by the IP set references in a
   * firewall. To determine how many CIDR blocks are available for you to use in a firewall, you can
   * call AvailableCIDRCount.
   */
  resolvedCidrCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipSetMetadataSchema: Schema<IpSetMetadata> = s.object<IpSetMetadata>(
  {
    resolvedCidrCount: s.optional(s.int()),
    _keysMap: {
      resolvedCidrCount: "ResolvedCIDRCount",
    },
  },
  { additionalProperties: s.json() },
);
