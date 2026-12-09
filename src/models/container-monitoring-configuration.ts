import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerAttributeSchema, type ContainerAttribute } from "./container-attribute.js";

export type ContainerMonitoringConfiguration = {
  /**
   * The ARN of the Amazon ECS or Amazon EKS cluster to monitor. The cluster must be in the same
   * Region and account as the container association.
   */
  clusterArn: string;
  /**
   * Key-value pairs that filter which containers are tracked. For Amazon EKS, you can filter by
   * namespace and Kubernetes labels. For Amazon ECS, you can filter by container instance
   * attributes (EC2 launch type only). Attribute values can contain wildcard patterns, for example
   * payments-*. Attribute keys must match exactly.
   */
  attributeFilters?: ContainerAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerMonitoringConfigurationSchema: Schema<ContainerMonitoringConfiguration> =
  s.object<ContainerMonitoringConfiguration>(
    {
      clusterArn: s.string(),
      attributeFilters: s.optional(s.array(s.lazy(() => containerAttributeSchema))),
      _keysMap: {
        clusterArn: "ClusterArn",
        attributeFilters: "AttributeFilters",
      },
    },
    { additionalProperties: s.json() },
  );
