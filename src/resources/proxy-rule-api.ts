import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsNetworkFirewallProxyRuleApiSchema,
  type XAmzTargetAwsNetworkFirewallProxyRuleApi,
} from "../models/xamz-target-aws-network-firewall-proxy-rule-api.js";
import {
  xAmzTargetDeleteProxyRulesSchema,
  type XAmzTargetDeleteProxyRules,
} from "../models/xamz-target-delete-proxy-rules.js";
import {
  xAmzTargetDescribeProxyRuleSchema,
  type XAmzTargetDescribeProxyRule,
} from "../models/xamz-target-describe-proxy-rule.js";
import {
  xAmzTargetUpdateProxyRuleSchema,
  type XAmzTargetUpdateProxyRule,
} from "../models/xamz-target-update-proxy-rule.js";
import type { Servers } from "../servers.js";

export class ProxyRuleApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Proxy Rules
   *
   * @remarks
   * Creates Network Firewall ProxyRule resources. Attaches new proxy rule(s) to an existing proxy
   * rule group. To retrieve information about individual proxy rules, use DescribeProxyRuleGroup
   * and DescribeProxyRule.
   *
   * @returns Success
   *
   * @throws {@link ProxyRuleApi.CreateProxyRulesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createProxyRules(
    request: ProxyRuleApi.CreateProxyRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyRuleApi.CreateProxyRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateProxyRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsNetworkFirewallProxyRuleApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyRuleApi.CreateProxyRulesError,
      },
      options,
    );
  }

  /**
   * Delete Proxy Rules
   *
   * @remarks
   * Deletes the specified ProxyRule(s). currently attached to a ProxyRuleGroup
   *
   * @returns Success
   *
   * @throws {@link ProxyRuleApi.DeleteProxyRulesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteProxyRules(
    request: ProxyRuleApi.DeleteProxyRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyRuleApi.DeleteProxyRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteProxyRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteProxyRulesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyRuleApi.DeleteProxyRulesError,
      },
      options,
    );
  }

  /**
   * Describe Proxy Rule
   *
   * @remarks
   * Returns the data objects for the specified proxy configuration for the specified proxy rule
   * group.
   *
   * @returns Success
   *
   * @throws {@link ProxyRuleApi.DescribeProxyRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeProxyRule(
    request: ProxyRuleApi.DescribeProxyRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyRuleApi.DescribeProxyRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeProxyRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeProxyRuleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyRuleApi.DescribeProxyRuleError,
      },
      options,
    );
  }

  /**
   * Update Proxy Rule
   *
   * @remarks
   * Updates the properties of the specified proxy rule.
   *
   * @returns Success
   *
   * @throws {@link ProxyRuleApi.UpdateProxyRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProxyRule(
    request: ProxyRuleApi.UpdateProxyRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyRuleApi.UpdateProxyRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateProxyRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateProxyRuleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyRuleApi.UpdateProxyRuleError,
      },
      options,
    );
  }
}

export namespace ProxyRuleApi {
  export type CreateProxyRulesRequestParams = {
    xAmzTarget: XAmzTargetAwsNetworkFirewallProxyRuleApi;
  };

  export class CreateProxyRulesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateProxyRulesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteProxyRulesRequestParams = {
    xAmzTarget: XAmzTargetDeleteProxyRules;
  };

  export class DeleteProxyRulesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProxyRulesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeProxyRuleRequestParams = {
    xAmzTarget: XAmzTargetDescribeProxyRule;
  };

  export class DescribeProxyRuleError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeProxyRuleError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateProxyRuleRequestParams = {
    xAmzTarget: XAmzTargetUpdateProxyRule;
  };

  export class UpdateProxyRuleError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProxyRuleError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
