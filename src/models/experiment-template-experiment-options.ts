import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountTargetingExperimentTemplateExperimentOptionsSchema,
  type AccountTargetingExperimentTemplateExperimentOptions,
} from "./account-targeting-experiment-template-experiment-options.js";
import {
  emptyTargetResolutionModeExperimentTemplateExperimentOptionsSchema,
  type EmptyTargetResolutionModeExperimentTemplateExperimentOptions,
} from "./empty-target-resolution-mode-experiment-template-experiment-options.js";

export type ExperimentTemplateExperimentOptions = {
  /** The account targeting setting for an experiment template. */
  accountTargeting?: AccountTargetingExperimentTemplateExperimentOptions;
  /** The empty target resolution mode for an experiment template. */
  emptyTargetResolutionMode?: EmptyTargetResolutionModeExperimentTemplateExperimentOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateExperimentOptionsSchema: Schema<ExperimentTemplateExperimentOptions> =
  s.object<ExperimentTemplateExperimentOptions>(
    {
      accountTargeting: s.optional(s.lazy(() => accountTargetingExperimentTemplateExperimentOptionsSchema)),
      emptyTargetResolutionMode: s.optional(
        s.lazy(() => emptyTargetResolutionModeExperimentTemplateExperimentOptionsSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
