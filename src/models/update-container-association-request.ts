import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerMonitoringConfigurationSchema,
  type ContainerMonitoringConfiguration,
} from "./container-monitoring-configuration.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  typeUpdateContainerAssociationRequestSchema,
  type TypeUpdateContainerAssociationRequest,
} from "./type-update-container-association-request.js";

export type UpdateContainerAssociationRequest = {
  /**
   * The descriptive name of the container association. You must specify the ARN or the name, and
   * you can specify both.
   */
  containerAssociationName?: string;
  /**
   * The Amazon Resource Name (ARN) of the container association. You must specify the ARN or the
   * name, and you can specify both.
   */
  containerAssociationArn?: string;
  /**
   * A description of the container association. When omitted, the existing description remains
   * unchanged. To clear the description, pass an empty string.
   */
  description?: string;
  /**
   * The container type. This value must match the existing type and can't be changed. Valid values:
   * ECS - Amazon Elastic Container Service EKS - Amazon Elastic Kubernetes Service
   */
  type: TypeUpdateContainerAssociationRequest;
  /**
   * The updated monitoring configurations for the container association. Each configuration
   * specifies an Amazon ECS or Amazon EKS cluster to monitor and optional attribute filters.
   */
  containerMonitoringConfigurations: ContainerMonitoringConfiguration[];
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
  updateToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContainerAssociationRequestSchema: Schema<UpdateContainerAssociationRequest> =
  s.object<UpdateContainerAssociationRequest>(
    {
      containerAssociationName: s.optional(s.string()),
      containerAssociationArn: s.optional(s.string()),
      description: s.optional(s.string()),
      type: typeUpdateContainerAssociationRequestSchema,
      containerMonitoringConfigurations: s.array(s.lazy(() => containerMonitoringConfigurationSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      updateToken: s.string(),
      _keysMap: {
        containerAssociationName: "ContainerAssociationName",
        containerAssociationArn: "ContainerAssociationArn",
        description: "Description",
        type: "Type",
        containerMonitoringConfigurations: "ContainerMonitoringConfigurations",
        tags: "Tags",
        updateToken: "UpdateToken",
      },
    },
    { additionalProperties: s.json() },
  );
