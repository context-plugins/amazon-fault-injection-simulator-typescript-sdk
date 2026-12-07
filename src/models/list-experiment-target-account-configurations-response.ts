import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentTargetAccountConfigurationSummarySchema,
  type ExperimentTargetAccountConfigurationSummary,
} from "./experiment-target-account-configuration-summary.js";

export type ListExperimentTargetAccountConfigurationsResponse = {
  /** The target account configurations. */
  targetAccountConfigurations?: ExperimentTargetAccountConfigurationSummary[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExperimentTargetAccountConfigurationsResponseSchema: Schema<ListExperimentTargetAccountConfigurationsResponse> =
  s.object<ListExperimentTargetAccountConfigurationsResponse>(
    {
      targetAccountConfigurations: s.optional(
        s.array(s.lazy(() => experimentTargetAccountConfigurationSummarySchema)),
      ),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
