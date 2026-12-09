import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsNetworkFirewallProxyRuleGroupApiSchema,
  type XAmzTargetAwsNetworkFirewallProxyRuleGroupApi,
} from "../models/xamz-target-aws-network-firewall-proxy-rule-group-api.js";
import {
  xAmzTargetDeleteProxyRuleGroupSchema,
  type XAmzTargetDeleteProxyRuleGroup,
} from "../models/xamz-target-delete-proxy-rule-group.js";
import {
  xAmzTargetDescribeProxyRuleGroupSchema,
  type XAmzTargetDescribeProxyRuleGroup,
} from "../models/xamz-target-describe-proxy-rule-group.js";
import {
  xAmzTargetListProxyRuleGroupsSchema,
  type XAmzTargetListProxyRuleGroups,
} from "../models/xamz-target-list-proxy-rule-groups.js";
import type { Servers } from "../servers.js";

export class ProxyRuleGroupApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Proxy Rule Group
   *
   * @remarks
   * Creates an Network Firewall ProxyRuleGroup Collections of related proxy filtering rules. Rule
   * groups help you manage and reuse sets of rules across multiple proxy configurations. To manage
   * a proxy rule group's tags, use the standard Amazon Web Services resource tagging operations,
   * ListTagsForResource, TagResource, and UntagResource. To retrieve information about proxy rule
   * groups, use ListProxyRuleGroups and DescribeProxyRuleGroup. To retrieve information about
   * individual proxy rules, use DescribeProxyRuleGroup and DescribeProxyRule.
   *
   * @returns Success
   *
   * @throws {@link ProxyRuleGroupApi.CreateProxyRuleGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createProxyRuleGroup(
    request: ProxyRuleGroupApi.CreateProxyRuleGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyRuleGroupApi.CreateProxyRuleGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateProxyRuleGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsNetworkFirewallProxyRuleGroupApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyRuleGroupApi.CreateProxyRuleGroupError,
      },
      options,
    );
  }

  /**
   * Delete Proxy Rule Group
   *
   * @remarks
   * Deletes the specified ProxyRuleGroup.
   *
   * @returns Success
   *
   * @throws {@link ProxyRuleGroupApi.DeleteProxyRuleGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteProxyRuleGroup(
    request: ProxyRuleGroupApi.DeleteProxyRuleGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyRuleGroupApi.DeleteProxyRuleGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteProxyRuleGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteProxyRuleGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyRuleGroupApi.DeleteProxyRuleGroupError,
      },
      options,
    );
  }

  /**
   * Describe Proxy Rule Group
   *
   * @remarks
   * Returns the data objects for the specified proxy rule group.
   *
   * @returns Success
   *
   * @throws {@link ProxyRuleGroupApi.DescribeProxyRuleGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeProxyRuleGroup(
    request: ProxyRuleGroupApi.DescribeProxyRuleGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyRuleGroupApi.DescribeProxyRuleGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeProxyRuleGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeProxyRuleGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyRuleGroupApi.DescribeProxyRuleGroupError,
      },
      options,
    );
  }

  /**
   * List Proxy Rule Groups
   *
   * @remarks
   * Retrieves the metadata for the proxy rule groups that you have defined. Depending on your
   * setting for max results and the number of proxy rule groups, a single call might not return the
   * full list.
   *
   * @returns Success
   *
   * @throws {@link ProxyRuleGroupApi.ListProxyRuleGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProxyRuleGroups(
    request: ProxyRuleGroupApi.ListProxyRuleGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProxyRuleGroupApi.ListProxyRuleGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListProxyRuleGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListProxyRuleGroupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProxyRuleGroupApi.ListProxyRuleGroupsError,
      },
      options,
    );
  }
}

export namespace ProxyRuleGroupApi {
  export type CreateProxyRuleGroupRequestParams = {
    xAmzTarget: XAmzTargetAwsNetworkFirewallProxyRuleGroupApi;
  };

  export class CreateProxyRuleGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateProxyRuleGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteProxyRuleGroupRequestParams = {
    xAmzTarget: XAmzTargetDeleteProxyRuleGroup;
  };

  export class DeleteProxyRuleGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProxyRuleGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeProxyRuleGroupRequestParams = {
    xAmzTarget: XAmzTargetDescribeProxyRuleGroup;
  };

  export class DescribeProxyRuleGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeProxyRuleGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListProxyRuleGroupsRequestParams = {
    xAmzTarget: XAmzTargetListProxyRuleGroups;
  };

  export class ListProxyRuleGroupsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListProxyRuleGroupsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
