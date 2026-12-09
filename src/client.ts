import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AmazonNeptuneManagementApi } from "./resources/amazon-neptune-management-api.js";
import { DbClusterEndpointApi } from "./resources/db-cluster-endpoint-api.js";
import { DbClusterParameterGroupApi } from "./resources/db-cluster-parameter-group-api.js";
import { DbParameterGroupApi } from "./resources/db-parameter-group-api.js";
import { EventSubscriptionApi } from "./resources/event-subscription-api.js";
import { Exporttasks } from "./resources/exporttasks.js";
import { OpenCypher } from "./resources/open-cypher.js";
import { Operations } from "./resources/operations.js";
import { Storage } from "./resources/storage.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Neptune. 3 operation(s).
 */
export class AmazonNeptuneClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #amazonNeptuneManagementApi?: AmazonNeptuneManagementApi;
  #dbClusterEndpointApi?: DbClusterEndpointApi;
  #dbClusterParameterGroupApi?: DbClusterParameterGroupApi;
  #dbParameterGroupApi?: DbParameterGroupApi;
  #eventSubscriptionApi?: EventSubscriptionApi;
  #exporttasks?: Exporttasks;
  #openCypher?: OpenCypher;
  #operations?: Operations;
  #storage?: Storage;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_NEPTUNE_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonNeptuneClient/0.1.0 TypeScript", schema: s.string() },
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

  get amazonNeptuneManagementApi(): AmazonNeptuneManagementApi {
    return (this.#amazonNeptuneManagementApi ??= new AmazonNeptuneManagementApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dbClusterEndpointApi(): DbClusterEndpointApi {
    return (this.#dbClusterEndpointApi ??= new DbClusterEndpointApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dbClusterParameterGroupApi(): DbClusterParameterGroupApi {
    return (this.#dbClusterParameterGroupApi ??= new DbClusterParameterGroupApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dbParameterGroupApi(): DbParameterGroupApi {
    return (this.#dbParameterGroupApi ??= new DbParameterGroupApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get eventSubscriptionApi(): EventSubscriptionApi {
    return (this.#eventSubscriptionApi ??= new EventSubscriptionApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get exporttasks(): Exporttasks {
    return (this.#exporttasks ??= new Exporttasks(this.#rawClient, this.#servers, this.#auth));
  }

  get openCypher(): OpenCypher {
    return (this.#openCypher ??= new OpenCypher(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get storage(): Storage {
    return (this.#storage ??= new Storage(this.#rawClient, this.#servers, this.#auth));
  }
}
