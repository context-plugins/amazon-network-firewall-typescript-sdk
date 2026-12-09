import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipAddressTypeSchema, type IpAddressType } from "./ip-address-type.js";

export type SubnetMapping = {
  /** The unique identifier for the subnet. */
  subnetId: string;
  /**
   * The subnet's IP address type. You can't change the IP address type after you create the subnet.
   */
  ipAddressType?: IpAddressType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subnetMappingSchema: Schema<SubnetMapping> = s.object<SubnetMapping>(
  {
    subnetId: s.string(),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeSchema)),
    _keysMap: {
      subnetId: "SubnetId",
      ipAddressType: "IPAddressType",
    },
  },
  { additionalProperties: s.json() },
);
