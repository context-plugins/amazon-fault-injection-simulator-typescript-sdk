import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { experimentErrorSchema, type ExperimentError } from "./experiment-error.js";
import { statusSchema, type Status } from "./status.js";

export type ExperimentState = {
  /** The state of the experiment. */
  status?: Status;
  /** The reason for the state. */
  reason?: string;
  error?: ExperimentError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentStateSchema: Schema<ExperimentState> = s.object<ExperimentState>(
  {
    status: s.optional(s.lazy(() => statusSchema)),
    reason: s.optional(s.string()),
    error: s.optional(s.lazy(() => experimentErrorSchema)),
  },
  { additionalProperties: s.json() },
);
