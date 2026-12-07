import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionsModeStartExperimentExperimentOptionsInputSchema,
  type ActionsModeStartExperimentExperimentOptionsInput,
} from "./actions-mode-start-experiment-experiment-options-input.js";

export type StartExperimentExperimentOptionsInput = {
  /** Specifies the actions mode for experiment options. */
  actionsMode?: ActionsModeStartExperimentExperimentOptionsInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startExperimentExperimentOptionsInputSchema: Schema<StartExperimentExperimentOptionsInput> =
  s.object<StartExperimentExperimentOptionsInput>(
    {
      actionsMode: s.optional(s.lazy(() => actionsModeStartExperimentExperimentOptionsInputSchema)),
    },
    { additionalProperties: s.json() },
  );
