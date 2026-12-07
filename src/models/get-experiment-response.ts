import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { experimentSchema, type Experiment } from "./experiment.js";

export type GetExperimentResponse = {
  experiment?: Experiment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getExperimentResponseSchema: Schema<GetExperimentResponse> = s.object<GetExperimentResponse>(
  {
    experiment: s.optional(s.lazy(() => experimentSchema)),
  },
  { additionalProperties: s.json() },
);
