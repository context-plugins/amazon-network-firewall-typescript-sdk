import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsNetworkFirewallVpcEndpointAssociationApiSchema,
  type XAmzTargetAwsNetworkFirewallVpcEndpointAssociationApi,
} from "../models/xamz-target-aws-network-firewall-vpc-endpoint-association-api.js";
import {
  xAmzTargetDeleteVpcEndpointAssociationSchema,
  type XAmzTargetDeleteVpcEndpointAssociation,
} from "../models/xamz-target-delete-vpc-endpoint-association.js";
import {
  xAmzTargetDescribeVpcEndpointAssociationSchema,
  type XAmzTargetDescribeVpcEndpointAssociation,
} from "../models/xamz-target-describe-vpc-endpoint-association.js";
import {
  xAmzTargetListVpcEndpointAssociationsSchema,
  type XAmzTargetListVpcEndpointAssociations,
} from "../models/xamz-target-list-vpc-endpoint-associations.js";
import type { Servers } from "../servers.js";

export class VpcEndpointAssociationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Vpc Endpoint Association
   *
   * @remarks
   * Creates a firewall endpoint for an Network Firewall firewall. This type of firewall endpoint is
   * independent of the firewall endpoints that you specify in the Firewall itself, and you define
   * it in addition to those endpoints after the firewall has been created. You can define a VPC
   * endpoint association using a different VPC than the one you used in the firewall
   * specifications.
   *
   * @returns Success
   *
   * @throws {@link VpcEndpointAssociationApi.CreateVpcEndpointAssociationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createVpcEndpointAssociation(
    request: VpcEndpointAssociationApi.CreateVpcEndpointAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, VpcEndpointAssociationApi.CreateVpcEndpointAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateVpcEndpointAssociation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsNetworkFirewallVpcEndpointAssociationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: VpcEndpointAssociationApi.CreateVpcEndpointAssociationError,
      },
      options,
    );
  }

  /**
   * Delete Vpc Endpoint Association
   *
   * @remarks
   * Deletes the specified VpcEndpointAssociation. You can check whether an endpoint association is
   * in use by reviewing the route tables for the Availability Zones where you have the endpoint
   * subnet mapping. You can retrieve the subnet mapping by calling DescribeVpcEndpointAssociation.
   * You define and update the route tables through Amazon VPC. As needed, update the route tables
   * for the Availability Zone to remove the firewall endpoint for the association. When the route
   * tables no longer use the firewall endpoint, you can remove the endpoint association safely.
   *
   * @returns Success
   *
   * @throws {@link VpcEndpointAssociationApi.DeleteVpcEndpointAssociationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteVpcEndpointAssociation(
    request: VpcEndpointAssociationApi.DeleteVpcEndpointAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, VpcEndpointAssociationApi.DeleteVpcEndpointAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteVpcEndpointAssociation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteVpcEndpointAssociationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: VpcEndpointAssociationApi.DeleteVpcEndpointAssociationError,
      },
      options,
    );
  }

  /**
   * Describe Vpc Endpoint Association
   *
   * @remarks
   * Returns the data object for the specified VPC endpoint association.
   *
   * @returns Success
   *
   * @throws {@link VpcEndpointAssociationApi.DescribeVpcEndpointAssociationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeVpcEndpointAssociation(
    request: VpcEndpointAssociationApi.DescribeVpcEndpointAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, VpcEndpointAssociationApi.DescribeVpcEndpointAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeVpcEndpointAssociation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeVpcEndpointAssociationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: VpcEndpointAssociationApi.DescribeVpcEndpointAssociationError,
      },
      options,
    );
  }

  /**
   * List Vpc Endpoint Associations
   *
   * @remarks
   * Retrieves the metadata for the VPC endpoint associations that you have defined. If you specify
   * a fireawll, this returns only the endpoint associations for that firewall. Depending on your
   * setting for max results and the number of associations, a single call might not return the full
   * list.
   *
   * @returns Success
   *
   * @throws {@link VpcEndpointAssociationApi.ListVpcEndpointAssociationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVpcEndpointAssociations(
    request: VpcEndpointAssociationApi.ListVpcEndpointAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, VpcEndpointAssociationApi.ListVpcEndpointAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListVpcEndpointAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListVpcEndpointAssociationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: VpcEndpointAssociationApi.ListVpcEndpointAssociationsError,
      },
      options,
    );
  }
}

export namespace VpcEndpointAssociationApi {
  export type CreateVpcEndpointAssociationRequestParams = {
    xAmzTarget: XAmzTargetAwsNetworkFirewallVpcEndpointAssociationApi;
  };

  export class CreateVpcEndpointAssociationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateVpcEndpointAssociationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteVpcEndpointAssociationRequestParams = {
    xAmzTarget: XAmzTargetDeleteVpcEndpointAssociation;
  };

  export class DeleteVpcEndpointAssociationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVpcEndpointAssociationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeVpcEndpointAssociationRequestParams = {
    xAmzTarget: XAmzTargetDescribeVpcEndpointAssociation;
  };

  export class DescribeVpcEndpointAssociationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeVpcEndpointAssociationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListVpcEndpointAssociationsRequestParams = {
    xAmzTarget: XAmzTargetListVpcEndpointAssociations;
  };

  export class ListVpcEndpointAssociationsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListVpcEndpointAssociationsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
