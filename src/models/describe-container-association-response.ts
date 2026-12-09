import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerMonitoringConfigurationSchema,
  type ContainerMonitoringConfiguration,
} from "./container-monitoring-configuration.js";
import { statusVariantTirdpgSchema, type StatusVariantTirdpg } from "./status-variant-tirdpg.js";
import { tagSchema, type Tag } from "./tag.js";
import { typeVariantHehyszSchema, type TypeVariantHehysz } from "./type-variant-hehysz.js";

export type DescribeContainerAssociationResponse = {
  /** The descriptive name of the container association. */
  containerAssociationName?: string;
  /** The Amazon Resource Name (ARN) of the container association. */
  containerAssociationArn?: string;
  /** A description of the container association. */
  description?: string;
  /**
   * The container type. Valid values: ECS - Amazon Elastic Container Service EKS - Amazon Elastic
   * Kubernetes Service
   */
  type?: TypeVariantHehysz;
  /** The monitoring configurations for the container association. */
  containerMonitoringConfigurations?: ContainerMonitoringConfiguration[];
  /** The current status of the container association. */
  status?: StatusVariantTirdpg;
  /** The number of CIDR blocks resolved from the monitored containers. */
  resolvedCidrCount?: number;
  /** The most recent time that Network Firewall updated the container association. */
  lastUpdatedTime?: Date;
  /** The key:value pairs to associate with the resource. */
  tags?: Tag[];
  /**
   * A token used for optimistic locking. Network Firewall returns a token to your requests that
   * access the container association. The token marks the state of the container association
   * resource at the time of the request. To make changes to the container association, you provide
   * the token in your request. Network Firewall uses the token to ensure that the container
   * association hasn't changed since you last retrieved it. If it has changed, the operation fails
   * with an InvalidTokenException. If this happens, retrieve the container association again to get
   * a current copy of it with a current token. Re
   */
  updateToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContainerAssociationResponseSchema: Schema<DescribeContainerAssociationResponse> =
  s.object<DescribeContainerAssociationResponse>(
    {
      containerAssociationName: s.optional(s.string()),
      containerAssociationArn: s.optional(s.string()),
      description: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeVariantHehyszSchema)),
      containerMonitoringConfigurations: s.optional(
        s.array(s.lazy(() => containerMonitoringConfigurationSchema)),
      ),
      status: s.optional(s.lazy(() => statusVariantTirdpgSchema)),
      resolvedCidrCount: s.optional(s.int()),
      lastUpdatedTime: s.optional(s.dateTime()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      updateToken: s.optional(s.string()),
      _keysMap: {
        containerAssociationName: "ContainerAssociationName",
        containerAssociationArn: "ContainerAssociationArn",
        description: "Description",
        type: "Type",
        containerMonitoringConfigurations: "ContainerMonitoringConfigurations",
        status: "Status",
        resolvedCidrCount: "ResolvedCidrCount",
        lastUpdatedTime: "LastUpdatedTime",
        tags: "Tags",
        updateToken: "UpdateToken",
      },
    },
    { additionalProperties: s.json() },
  );
