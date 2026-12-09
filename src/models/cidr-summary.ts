import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipSetMetadataSchema, type IpSetMetadata } from "./ip-set-metadata.js";

export type CidrSummary = {
  /** The number of CIDR blocks available for use by the IP set references in a firewall. */
  availableCidrCount?: number;
  /** The number of CIDR blocks used by the IP set references in a firewall. */
  utilizedCidrCount?: number;
  /** The list of the IP set references used by a firewall. */
  ipSetReferences?: Record<string, IpSetMetadata>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cidrSummarySchema: Schema<CidrSummary> = s.object<CidrSummary>(
  {
    availableCidrCount: s.optional(s.int()),
    utilizedCidrCount: s.optional(s.int()),
    ipSetReferences: s.optional(
      s.record(
        s.string(),
        s.lazy(() => ipSetMetadataSchema),
      ),
    ),
    _keysMap: {
      availableCidrCount: "AvailableCIDRCount",
      utilizedCidrCount: "UtilizedCIDRCount",
      ipSetReferences: "IPSetReferences",
    },
  },
  { additionalProperties: s.json() },
);
