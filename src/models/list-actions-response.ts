import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSummarySchema, type ActionSummary } from "./action-summary.js";

export type ListActionsResponse = {
  /** The actions. */
  actions?: ActionSummary[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listActionsResponseSchema: Schema<ListActionsResponse> = s.object<ListActionsResponse>(
  {
    actions: s.optional(s.array(s.lazy(() => actionSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
