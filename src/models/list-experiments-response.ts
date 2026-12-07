import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { experimentSummarySchema, type ExperimentSummary } from "./experiment-summary.js";

export type ListExperimentsResponse = {
  /** The experiments. */
  experiments?: ExperimentSummary[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExperimentsResponseSchema: Schema<ListExperimentsResponse> =
  s.object<ListExperimentsResponse>(
    {
      experiments: s.optional(s.array(s.lazy(() => experimentSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
