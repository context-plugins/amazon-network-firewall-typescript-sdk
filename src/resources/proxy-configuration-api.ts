import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsNetworkFirewallProxyConfigurationApiSchema,
  type XAmzTargetAwsNetworkFirewallProxyConfigurationApi,
} from "../models/xamz-target-aws-network-firewall-proxy-configuration-api.js";
import {
  xAmzTargetDeleteProxyConfigurationSchema,
  type XAmzTargetDeleteProxyConfiguration,
} from "../models/xamz-target-delete-proxy-configuration.js";
import {
  xAmzTargetDescribeProxyConfigurationSchema,
  type XAmzTargetDescribeProxyConfiguration,
} from "../models/xamz-target-describe-proxy-configuration.js";
import {
  xAmzTargetListProxyConfigurationsSchema,
  type XAmzTargetListProxyConfigurations,
} from "../models/xamz-target-list-proxy-configurations.js";
import {
  xAmzTargetUpdateProxyConfigurationSchema,
  type XAmzTargetUpdateProxyConfiguration,
} from "../models/xamz-target-update-proxy-configuration.js";
import type { Servers } from "../servers.js";

export class ProxyConfigurationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Proxy Configuration
   *
   * @remarks
   * Creates an Network Firewall ProxyConfiguration A Proxy Configuration defines the monitoring and
   * protection behavior for a Proxy. The details of the behavior are defined in the rule groups
   * that you add to your configuration. To manage a proxy configuration's tags, use the standard
   * Amazon Web Services resource tagging operations, ListTagsForResource, TagResource, and
   * UntagResource. To retrieve information about proxies, use ListProxyConfigurations and
   * DescribeProxyConfiguration.
   *
   * @returns Success
   *
   * @throws {@link ProxyConfigurationApi.CreateProxyConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createProxyConfiguration(
    request: ProxyConfigurationApi.CreateProxyConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyConfigurationApi.CreateProxyConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateProxyConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsNetworkFirewallProxyConfigurationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyConfigurationApi.CreateProxyConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Proxy Configuration
   *
   * @remarks
   * Deletes the specified ProxyConfiguration.
   *
   * @returns Success
   *
   * @throws {@link ProxyConfigurationApi.DeleteProxyConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteProxyConfiguration(
    request: ProxyConfigurationApi.DeleteProxyConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyConfigurationApi.DeleteProxyConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteProxyConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteProxyConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyConfigurationApi.DeleteProxyConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Proxy Configuration
   *
   * @remarks
   * Returns the data objects for the specified proxy configuration.
   *
   * @returns Success
   *
   * @throws {@link ProxyConfigurationApi.DescribeProxyConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeProxyConfiguration(
    request: ProxyConfigurationApi.DescribeProxyConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyConfigurationApi.DescribeProxyConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeProxyConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeProxyConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyConfigurationApi.DescribeProxyConfigurationError,
      },
      options,
    );
  }

  /**
   * List Proxy Configurations
   *
   * @remarks
   * Retrieves the metadata for the proxy configuration that you have defined. Depending on your
   * setting for max results and the number of proxy configurations, a single call might not return
   * the full list.
   *
   * @returns Success
   *
   * @throws {@link ProxyConfigurationApi.ListProxyConfigurationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProxyConfigurations(
    request: ProxyConfigurationApi.ListProxyConfigurationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyConfigurationApi.ListProxyConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListProxyConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListProxyConfigurationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyConfigurationApi.ListProxyConfigurationsError,
      },
      options,
    );
  }

  /**
   * Update Proxy Configuration
   *
   * @remarks
   * Updates the properties of the specified proxy configuration.
   *
   * @returns Success
   *
   * @throws {@link ProxyConfigurationApi.UpdateProxyConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProxyConfiguration(
    request: ProxyConfigurationApi.UpdateProxyConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyConfigurationApi.UpdateProxyConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateProxyConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateProxyConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyConfigurationApi.UpdateProxyConfigurationError,
      },
      options,
    );
  }
}

export namespace ProxyConfigurationApi {
  export type CreateProxyConfigurationRequestParams = {
    xAmzTarget: XAmzTargetAwsNetworkFirewallProxyConfigurationApi;
  };

  export class CreateProxyConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateProxyConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteProxyConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDeleteProxyConfiguration;
  };

  export class DeleteProxyConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProxyConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeProxyConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDescribeProxyConfiguration;
  };

  export class DescribeProxyConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeProxyConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListProxyConfigurationsRequestParams = {
    xAmzTarget: XAmzTargetListProxyConfigurations;
  };

  export class ListProxyConfigurationsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListProxyConfigurationsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateProxyConfigurationRequestParams = {
    xAmzTarget: XAmzTargetUpdateProxyConfiguration;
  };

  export class UpdateProxyConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProxyConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
