import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusExperimentActionStateSchema,
  type StatusExperimentActionState,
} from "./status-experiment-action-state.js";

export type ExperimentActionState = {
  /** The state of the action. */
  status?: StatusExperimentActionState;
  /** The reason for the state. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentActionStateSchema: Schema<ExperimentActionState> = s.object<ExperimentActionState>(
  {
    status: s.optional(s.lazy(() => statusExperimentActionStateSchema)),
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
