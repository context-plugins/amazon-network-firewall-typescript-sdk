import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsNetworkFirewallContainerAssociationApiSchema,
  type XAmzTargetAwsNetworkFirewallContainerAssociationApi,
} from "../models/xamz-target-aws-network-firewall-container-association-api.js";
import {
  xAmzTargetDeleteContainerAssociationSchema,
  type XAmzTargetDeleteContainerAssociation,
} from "../models/xamz-target-delete-container-association.js";
import {
  xAmzTargetDescribeContainerAssociationSchema,
  type XAmzTargetDescribeContainerAssociation,
} from "../models/xamz-target-describe-container-association.js";
import {
  xAmzTargetListContainerAssociationsSchema,
  type XAmzTargetListContainerAssociations,
} from "../models/xamz-target-list-container-associations.js";
import {
  xAmzTargetUpdateContainerAssociationSchema,
  type XAmzTargetUpdateContainerAssociation,
} from "../models/xamz-target-update-container-association.js";
import type { Servers } from "../servers.js";

export class ContainerAssociation {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Container Association
   *
   * @remarks
   * Creates a Network Firewall container association. The association monitors container lifecycle
   * events in your Amazon ECS or Amazon EKS clusters and resolves running container addresses for
   * use in firewall rules.
   *
   * @returns Success
   *
   * @throws {@link ContainerAssociation.CreateContainerAssociationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createContainerAssociation(
    request: ContainerAssociation.CreateContainerAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerAssociation.CreateContainerAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateContainerAssociation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsNetworkFirewallContainerAssociationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerAssociation.CreateContainerAssociationError,
      },
      options,
    );
  }

  /**
   * Delete Container Association
   *
   * @remarks
   * Deletes a container association. The resource transitions to a DELETING state. Deletion is
   * asynchronous - Network Firewall returns immediately while cleanup proceeds in the background.
   * You can't delete a container association while a rule group references it.
   *
   * @returns Success
   *
   * @throws {@link ContainerAssociation.DeleteContainerAssociationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteContainerAssociation(
    request: ContainerAssociation.DeleteContainerAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerAssociation.DeleteContainerAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteContainerAssociation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteContainerAssociationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerAssociation.DeleteContainerAssociationError,
      },
      options,
    );
  }

  /**
   * Describe Container Association
   *
   * @remarks
   * Retrieves the configuration and status of a container association.
   *
   * @returns Success
   *
   * @throws {@link ContainerAssociation.DescribeContainerAssociationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeContainerAssociation(
    request: ContainerAssociation.DescribeContainerAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerAssociation.DescribeContainerAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeContainerAssociation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeContainerAssociationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerAssociation.DescribeContainerAssociationError,
      },
      options,
    );
  }

  /**
   * List Container Associations
   *
   * @remarks
   * Lists the container associations in your account and Region. Use the NextToken parameter in
   * subsequent requests to retrieve additional results.
   *
   * @returns Success
   *
   * @throws {@link ContainerAssociation.ListContainerAssociationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listContainerAssociations(
    request: ContainerAssociation.ListContainerAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerAssociation.ListContainerAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListContainerAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListContainerAssociationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerAssociation.ListContainerAssociationsError,
      },
      options,
    );
  }

  /**
   * Update Container Association
   *
   * @remarks
   * Updates the monitoring configurations and description of a container association. You can't
   * change the container type after creation. Provide an update token to enable optimistic
   * concurrency control.
   *
   * @returns Success
   *
   * @throws {@link ContainerAssociation.UpdateContainerAssociationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateContainerAssociation(
    request: ContainerAssociation.UpdateContainerAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerAssociation.UpdateContainerAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateContainerAssociation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateContainerAssociationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerAssociation.UpdateContainerAssociationError,
      },
      options,
    );
  }
}

export namespace ContainerAssociation {
  export type CreateContainerAssociationRequestParams = {
    xAmzTarget: XAmzTargetAwsNetworkFirewallContainerAssociationApi;
  };

  export class CreateContainerAssociationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateContainerAssociationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteContainerAssociationRequestParams = {
    xAmzTarget: XAmzTargetDeleteContainerAssociation;
  };

  export class DeleteContainerAssociationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContainerAssociationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeContainerAssociationRequestParams = {
    xAmzTarget: XAmzTargetDescribeContainerAssociation;
  };

  export class DescribeContainerAssociationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeContainerAssociationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListContainerAssociationsRequestParams = {
    xAmzTarget: XAmzTargetListContainerAssociations;
  };

  export class ListContainerAssociationsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListContainerAssociationsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateContainerAssociationRequestParams = {
    xAmzTarget: XAmzTargetUpdateContainerAssociation;
  };

  export class UpdateContainerAssociationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContainerAssociationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
