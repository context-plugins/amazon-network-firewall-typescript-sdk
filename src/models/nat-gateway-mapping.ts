import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NatGatewayMapping = {
  /** A unique identifier for the NAT gateway to use with proxy resources. */
  natGatewayId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const natGatewayMappingSchema: Schema<NatGatewayMapping> = s.object<NatGatewayMapping>(
  {
    natGatewayId: s.string(),
    _keysMap: {
      natGatewayId: "NatGatewayId",
    },
  },
  { additionalProperties: s.json() },
);
