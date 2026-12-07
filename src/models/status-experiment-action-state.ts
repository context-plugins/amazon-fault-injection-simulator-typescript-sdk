import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the action. */
export const StatusExperimentActionState = {
  Pending: "pending",
  Initiating: "initiating",
  Running: "running",
  Completed: "completed",
  Cancelled: "cancelled",
  Stopping: "stopping",
  Stopped: "stopped",
  Failed: "failed",
  Skipped: "skipped",
} as const;
export type StatusExperimentActionState =
  | (typeof StatusExperimentActionState)[keyof typeof StatusExperimentActionState]
  | (string & {});

export const statusExperimentActionStateSchema: EnumSchema<StatusExperimentActionState> =
  s.enumOf<StatusExperimentActionState>(StatusExperimentActionState);
