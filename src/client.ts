import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Actions } from "./resources/actions.js";
import { ExperimentTemplates } from "./resources/experiment-templates.js";
import { Experiments } from "./resources/experiments.js";
import { Operations } from "./resources/operations.js";
import { SafetyLevers } from "./resources/safety-levers.js";
import { Tagging } from "./resources/tagging.js";
import { TargetResourceTypes } from "./resources/target-resource-types.js";
import { Targetaccountconfigurations } from "./resources/targetaccountconfigurations.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Fault Injection Simulator. 2 operation(s).
 */
export class AmazonFaultInjectionSimulatorClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #actions?: Actions;
  #experimentTemplates?: ExperimentTemplates;
  #experiments?: Experiments;
  #operations?: Operations;
  #safetyLevers?: SafetyLevers;
  #tagging?: Tagging;
  #targetResourceTypes?: TargetResourceTypes;
  #targetaccountconfigurations?: Targetaccountconfigurations;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_FAULT_INJECTION_SIMULATOR_LOG"),
      defaultHeaders: [
        {
          name: "User-Agent",
          value: "AmazonFaultInjectionSimulatorClient/0.1.0 TypeScript",
          schema: s.string(),
        },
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

  get actions(): Actions {
    return (this.#actions ??= new Actions(this.#rawClient, this.#servers, this.#auth));
  }

  get experimentTemplates(): ExperimentTemplates {
    return (this.#experimentTemplates ??= new ExperimentTemplates(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get experiments(): Experiments {
    return (this.#experiments ??= new Experiments(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get safetyLevers(): SafetyLevers {
    return (this.#safetyLevers ??= new SafetyLevers(this.#rawClient, this.#servers, this.#auth));
  }

  get tagging(): Tagging {
    return (this.#tagging ??= new Tagging(this.#rawClient, this.#servers, this.#auth));
  }

  get targetResourceTypes(): TargetResourceTypes {
    return (this.#targetResourceTypes ??= new TargetResourceTypes(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get targetaccountconfigurations(): Targetaccountconfigurations {
    return (this.#targetaccountconfigurations ??= new Targetaccountconfigurations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }
}
