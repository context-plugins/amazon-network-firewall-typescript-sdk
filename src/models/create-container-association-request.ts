import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerMonitoringConfigurationSchema,
  type ContainerMonitoringConfiguration,
} from "./container-monitoring-configuration.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  typeAwsNetworkFirewallContainerAssociationApiSchema,
  type TypeAwsNetworkFirewallContainerAssociationApi,
} from "./type-aws-network-firewall-container-association-api.js";

export type CreateContainerAssociationRequest = {
  /**
   * The descriptive name of the container association. You can't change the name of a container
   * association after you create it.
   */
  containerAssociationName: string;
  /** A description of the container association. */
  description?: string;
  /**
   * The type of containers to monitor. You can't change the container type after creation. Valid
   * values: ECS - Amazon Elastic Container Service EKS - Amazon Elastic Kubernetes Service
   */
  type: TypeAwsNetworkFirewallContainerAssociationApi;
  /**
   * The monitoring configurations for the container association. Each configuration specifies an
   * Amazon ECS or Amazon EKS cluster to monitor and optional attribute filters to narrow which
   * containers are tracked.
   */
  containerMonitoringConfigurations: ContainerMonitoringConfiguration[];
  /** The key:value pairs to associate with the resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContainerAssociationRequestSchema: Schema<CreateContainerAssociationRequest> =
  s.object<CreateContainerAssociationRequest>(
    {
      containerAssociationName: s.string(),
      description: s.optional(s.string()),
      type: typeAwsNetworkFirewallContainerAssociationApiSchema,
      containerMonitoringConfigurations: s.array(s.lazy(() => containerMonitoringConfigurationSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        containerAssociationName: "ContainerAssociationName",
        description: "Description",
        type: "Type",
        containerMonitoringConfigurations: "ContainerMonitoringConfigurations",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
