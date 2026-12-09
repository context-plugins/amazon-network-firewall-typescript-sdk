import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subnetMappingSchema, type SubnetMapping } from "./subnet-mapping.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateVpcEndpointAssociationRequest = {
  /** The Amazon Resource Name (ARN) of the firewall. */
  firewallArn: string;
  /** The unique identifier of the VPC where you want to create a firewall endpoint. */
  vpcId: string;
  subnetMapping: SubnetMapping;
  /** A description of the VPC endpoint association. */
  description?: string;
  /** The key:value pairs to associate with the resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVpcEndpointAssociationRequestSchema: Schema<CreateVpcEndpointAssociationRequest> =
  s.object<CreateVpcEndpointAssociationRequest>(
    {
      firewallArn: s.string(),
      vpcId: s.string(),
      subnetMapping: subnetMappingSchema,
      description: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        firewallArn: "FirewallArn",
        vpcId: "VpcId",
        subnetMapping: "SubnetMapping",
        description: "Description",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
