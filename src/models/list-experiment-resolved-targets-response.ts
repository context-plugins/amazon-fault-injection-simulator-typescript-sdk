import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resolvedTargetSchema, type ResolvedTarget } from "./resolved-target.js";

export type ListExperimentResolvedTargetsResponse = {
  /** The resolved targets. */
  resolvedTargets?: ResolvedTarget[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExperimentResolvedTargetsResponseSchema: Schema<ListExperimentResolvedTargetsResponse> =
  s.object<ListExperimentResolvedTargetsResponse>(
    {
      resolvedTargets: s.optional(s.array(s.lazy(() => resolvedTargetSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
