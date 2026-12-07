import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  targetResourceTypeSummarySchema,
  type TargetResourceTypeSummary,
} from "./target-resource-type-summary.js";

export type ListTargetResourceTypesResponse = {
  /** The target resource types. */
  targetResourceTypes?: TargetResourceTypeSummary[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTargetResourceTypesResponseSchema: Schema<ListTargetResourceTypesResponse> =
  s.object<ListTargetResourceTypesResponse>(
    {
      targetResourceTypes: s.optional(s.array(s.lazy(() => targetResourceTypeSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
