import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { experimentActionStateSchema, type ExperimentActionState } from "./experiment-action-state.js";

export type ExperimentAction = {
  /** The ID of the action. */
  actionId?: string;
  /** The description for the action. */
  description?: string;
  /** The parameters for the action. */
  parameters?: Record<string, string>;
  /** The targets for the action. */
  targets?: Record<string, string>;
  /** The name of the action that must be completed before this action starts. */
  startAfter?: string[];
  state?: ExperimentActionState;
  /** The time that the action started. */
  startTime?: Date;
  /** The time that the action ended. */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentActionSchema: Schema<ExperimentAction> = s.object<ExperimentAction>(
  {
    actionId: s.optional(s.string()),
    description: s.optional(s.string()),
    parameters: s.optional(s.record(s.string(), s.string())),
    targets: s.optional(s.record(s.string(), s.string())),
    startAfter: s.optional(s.array(s.string())),
    state: s.optional(s.lazy(() => experimentActionStateSchema)),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
