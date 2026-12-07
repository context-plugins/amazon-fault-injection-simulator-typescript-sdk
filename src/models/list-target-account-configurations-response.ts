import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  targetAccountConfigurationSummarySchema,
  type TargetAccountConfigurationSummary,
} from "./target-account-configuration-summary.js";

export type ListTargetAccountConfigurationsResponse = {
  /** The target account configurations. */
  targetAccountConfigurations?: TargetAccountConfigurationSummary[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTargetAccountConfigurationsResponseSchema: Schema<ListTargetAccountConfigurationsResponse> =
  s.object<ListTargetAccountConfigurationsResponse>(
    {
      targetAccountConfigurations: s.optional(s.array(s.lazy(() => targetAccountConfigurationSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
