import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentTemplateSummarySchema,
  type ExperimentTemplateSummary,
} from "./experiment-template-summary.js";

export type ListExperimentTemplatesResponse = {
  /** The experiment templates. */
  experimentTemplates?: ExperimentTemplateSummary[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExperimentTemplatesResponseSchema: Schema<ListExperimentTemplatesResponse> =
  s.object<ListExperimentTemplatesResponse>(
    {
      experimentTemplates: s.optional(s.array(s.lazy(() => experimentTemplateSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
