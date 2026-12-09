import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AvailabilityZoneMapping = {
  /**
   * The ID of the Availability Zone where the firewall endpoint is located. For example,
   * us-east-2a. The Availability Zone must be in the same Region as the transit gateway.
   */
  availabilityZone: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availabilityZoneMappingSchema: Schema<AvailabilityZoneMapping> =
  s.object<AvailabilityZoneMapping>(
    {
      availabilityZone: s.string(),
      _keysMap: {
        availabilityZone: "AvailabilityZone",
      },
    },
    { additionalProperties: s.json() },
  );
