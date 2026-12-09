import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AwsNetworkFirewall } from "./resources/aws-network-firewall.js";
import { ContainerAssociation } from "./resources/container-association.js";
import { FirewallPolicyV2Api } from "./resources/firewall-policy-v2-api.js";
import { NetworkFirewallTransitGatewayAttachment } from "./resources/network-firewall-transit-gateway-attachment.js";
import { Operations } from "./resources/operations.js";
import { ProxyApi } from "./resources/proxy-api.js";
import { ProxyConfigurationApi } from "./resources/proxy-configuration-api.js";
import { ProxyRuleApi } from "./resources/proxy-rule-api.js";
import { ProxyRuleGroupApi } from "./resources/proxy-rule-group-api.js";
import { VpcEndpointAssociationApi } from "./resources/vpc-endpoint-association-api.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Network Firewall. 36 operation(s).
 */
export class AmazonNetworkFirewallClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #awsNetworkFirewall?: AwsNetworkFirewall;
  #containerAssociation?: ContainerAssociation;
  #firewallPolicyV2Api?: FirewallPolicyV2Api;
  #networkFirewallTransitGatewayAttachment?: NetworkFirewallTransitGatewayAttachment;
  #operations?: Operations;
  #proxyApi?: ProxyApi;
  #proxyConfigurationApi?: ProxyConfigurationApi;
  #proxyRuleApi?: ProxyRuleApi;
  #proxyRuleGroupApi?: ProxyRuleGroupApi;
  #vpcEndpointAssociationApi?: VpcEndpointAssociationApi;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_NETWORK_FIREWALL_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonNetworkFirewallClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get awsNetworkFirewall(): AwsNetworkFirewall {
    return (this.#awsNetworkFirewall ??= new AwsNetworkFirewall(this.#rawClient, this.#servers, this.#auth));
  }

  get containerAssociation(): ContainerAssociation {
    return (this.#containerAssociation ??= new ContainerAssociation(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get firewallPolicyV2Api(): FirewallPolicyV2Api {
    return (this.#firewallPolicyV2Api ??= new FirewallPolicyV2Api(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get networkFirewallTransitGatewayAttachment(): NetworkFirewallTransitGatewayAttachment {
    return (this.#networkFirewallTransitGatewayAttachment ??= new NetworkFirewallTransitGatewayAttachment(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get proxyApi(): ProxyApi {
    return (this.#proxyApi ??= new ProxyApi(this.#rawClient, this.#servers, this.#auth));
  }

  get proxyConfigurationApi(): ProxyConfigurationApi {
    return (this.#proxyConfigurationApi ??= new ProxyConfigurationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get proxyRuleApi(): ProxyRuleApi {
    return (this.#proxyRuleApi ??= new ProxyRuleApi(this.#rawClient, this.#servers, this.#auth));
  }

  get proxyRuleGroupApi(): ProxyRuleGroupApi {
    return (this.#proxyRuleGroupApi ??= new ProxyRuleGroupApi(this.#rawClient, this.#servers, this.#auth));
  }

  get vpcEndpointAssociationApi(): VpcEndpointAssociationApi {
    return (this.#vpcEndpointAssociationApi ??= new VpcEndpointAssociationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }
}
