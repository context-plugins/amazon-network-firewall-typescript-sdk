import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsNetworkFirewallProxyApiSchema,
  type XAmzTargetAwsNetworkFirewallProxyApi,
} from "../models/xamz-target-aws-network-firewall-proxy-api.js";
import {
  xAmzTargetDeleteProxySchema,
  type XAmzTargetDeleteProxy,
} from "../models/xamz-target-delete-proxy.js";
import {
  xAmzTargetDescribeProxySchema,
  type XAmzTargetDescribeProxy,
} from "../models/xamz-target-describe-proxy.js";
import {
  xAmzTargetListProxiesSchema,
  type XAmzTargetListProxies,
} from "../models/xamz-target-list-proxies.js";
import {
  xAmzTargetUpdateProxySchema,
  type XAmzTargetUpdateProxy,
} from "../models/xamz-target-update-proxy.js";
import type { Servers } from "../servers.js";

export class ProxyApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Proxy
   *
   * @remarks
   * Creates an Network Firewall Proxy Attaches a Proxy configuration to a NAT Gateway. To manage a
   * proxy's tags, use the standard Amazon Web Services resource tagging operations,
   * ListTagsForResource, TagResource, and UntagResource. To retrieve information about proxies, use
   * ListProxies and DescribeProxy.
   *
   * @returns Success
   *
   * @throws {@link ProxyApi.CreateProxyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createProxy(
    request: ProxyApi.CreateProxyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyApi.CreateProxyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateProxy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsNetworkFirewallProxyApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyApi.CreateProxyError,
      },
      options,
    );
  }

  /**
   * Delete Proxy
   *
   * @remarks
   * Deletes the specified Proxy. Detaches a Proxy configuration from a NAT Gateway.
   *
   * @returns Success
   *
   * @throws {@link ProxyApi.DeleteProxyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteProxy(
    request: ProxyApi.DeleteProxyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyApi.DeleteProxyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteProxy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteProxySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyApi.DeleteProxyError,
      },
      options,
    );
  }

  /**
   * Describe Proxy
   *
   * @remarks
   * Returns the data objects for the specified proxy.
   *
   * @returns Success
   *
   * @throws {@link ProxyApi.DescribeProxyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeProxy(
    request: ProxyApi.DescribeProxyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyApi.DescribeProxyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeProxy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeProxySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyApi.DescribeProxyError,
      },
      options,
    );
  }

  /**
   * List Proxies
   *
   * @remarks
   * Retrieves the metadata for the proxies that you have defined. Depending on your setting for max
   * results and the number of proxies, a single call might not return the full list.
   *
   * @returns Success
   *
   * @throws {@link ProxyApi.ListProxiesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProxies(
    request: ProxyApi.ListProxiesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyApi.ListProxiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListProxies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListProxiesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyApi.ListProxiesError,
      },
      options,
    );
  }

  /**
   * Update Proxy
   *
   * @remarks
   * Updates the properties of the specified proxy.
   *
   * @returns Success
   *
   * @throws {@link ProxyApi.UpdateProxyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProxy(
    request: ProxyApi.UpdateProxyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyApi.UpdateProxyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateProxy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateProxySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyApi.UpdateProxyError,
      },
      options,
    );
  }
}

export namespace ProxyApi {
  export type CreateProxyRequestParams = {
    xAmzTarget: XAmzTargetAwsNetworkFirewallProxyApi;
  };

  export class CreateProxyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateProxyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteProxyRequestParams = {
    xAmzTarget: XAmzTargetDeleteProxy;
  };

  export class DeleteProxyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProxyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeProxyRequestParams = {
    xAmzTarget: XAmzTargetDescribeProxy;
  };

  export class DescribeProxyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeProxyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListProxiesRequestParams = {
    xAmzTarget: XAmzTargetListProxies;
  };

  export class ListProxiesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListProxiesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateProxyRequestParams = {
    xAmzTarget: XAmzTargetUpdateProxy;
  };

  export class UpdateProxyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProxyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
