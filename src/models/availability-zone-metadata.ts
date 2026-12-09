import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipAddressTypeAwsNetworkFirewallOperationsApiSchema,
  type IpAddressTypeAwsNetworkFirewallOperationsApi,
} from "./ip-address-type-aws-network-firewall-operations-api.js";

export type AvailabilityZoneMetadata = {
  /**
   * The IP address type of the Firewall subnet in the Availability Zone. You can't change the IP
   * address type after you create the subnet.
   */
  ipAddressType?: IpAddressTypeAwsNetworkFirewallOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availabilityZoneMetadataSchema: Schema<AvailabilityZoneMetadata> =
  s.object<AvailabilityZoneMetadata>(
    {
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeAwsNetworkFirewallOperationsApiSchema)),
      _keysMap: {
        ipAddressType: "IPAddressType",
      },
    },
    { additionalProperties: s.json() },
  );
