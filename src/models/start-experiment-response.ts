import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { experimentSchema, type Experiment } from "./experiment.js";

export type StartExperimentResponse = {
  experiment?: Experiment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startExperimentResponseSchema: Schema<StartExperimentResponse> =
  s.object<StartExperimentResponse>(
    {
      experiment: s.optional(s.lazy(() => experimentSchema)),
    },
    { additionalProperties: s.json() },
  );
