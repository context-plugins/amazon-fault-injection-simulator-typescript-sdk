import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentTargetAccountConfigurationSchema,
  type ExperimentTargetAccountConfiguration,
} from "./experiment-target-account-configuration.js";

export type GetExperimentTargetAccountConfigurationResponse = {
  targetAccountConfiguration?: ExperimentTargetAccountConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getExperimentTargetAccountConfigurationResponseSchema: Schema<GetExperimentTargetAccountConfigurationResponse> =
  s.object<GetExperimentTargetAccountConfigurationResponse>(
    {
      targetAccountConfiguration: s.optional(s.lazy(() => experimentTargetAccountConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
