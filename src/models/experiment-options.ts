import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountTargetingAwsFaultInjectionSimulatorExperimentsApiSchema,
  type AccountTargetingAwsFaultInjectionSimulatorExperimentsApi,
} from "./account-targeting-aws-fault-injection-simulator-experiments-api.js";
import { actionsModeSchema, type ActionsMode } from "./actions-mode.js";
import {
  emptyTargetResolutionModeAwsFaultInjectionSimulatorExperimentsApiSchema,
  type EmptyTargetResolutionModeAwsFaultInjectionSimulatorExperimentsApi,
} from "./empty-target-resolution-mode-aws-fault-injection-simulator-experiments-api.js";

export type ExperimentOptions = {
  /** The account targeting setting for an experiment. */
  accountTargeting?: AccountTargetingAwsFaultInjectionSimulatorExperimentsApi;
  /** The empty target resolution mode for an experiment. */
  emptyTargetResolutionMode?: EmptyTargetResolutionModeAwsFaultInjectionSimulatorExperimentsApi;
  /** The actions mode of the experiment that is set from the StartExperiment API command. */
  actionsMode?: ActionsMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentOptionsSchema: Schema<ExperimentOptions> = s.object<ExperimentOptions>(
  {
    accountTargeting: s.optional(
      s.lazy(() => accountTargetingAwsFaultInjectionSimulatorExperimentsApiSchema),
    ),
    emptyTargetResolutionMode: s.optional(
      s.lazy(() => emptyTargetResolutionModeAwsFaultInjectionSimulatorExperimentsApiSchema),
    ),
    actionsMode: s.optional(s.lazy(() => actionsModeSchema)),
  },
  { additionalProperties: s.json() },
);
