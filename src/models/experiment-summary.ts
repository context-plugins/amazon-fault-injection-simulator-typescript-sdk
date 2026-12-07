import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { experimentOptionsSchema, type ExperimentOptions } from "./experiment-options.js";
import { experimentStateSchema, type ExperimentState } from "./experiment-state.js";

export type ExperimentSummary = {
  /** The ID of the experiment. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the experiment. */
  arn?: string;
  /** The ID of the experiment template. */
  experimentTemplateId?: string;
  state?: ExperimentState;
  /** The time that the experiment was created. */
  creationTime?: Date;
  /** The tags for the experiment. */
  tags?: Record<string, string>;
  experimentOptions?: ExperimentOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentSummarySchema: Schema<ExperimentSummary> = s.object<ExperimentSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    experimentTemplateId: s.optional(s.string()),
    state: s.optional(s.lazy(() => experimentStateSchema)),
    creationTime: s.optional(s.dateTime()),
    tags: s.optional(s.record(s.string(), s.string())),
    experimentOptions: s.optional(s.lazy(() => experimentOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
