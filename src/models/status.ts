import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the experiment. */
export const Status = {
  Pending: "pending",
  Initiating: "initiating",
  Running: "running",
  Completed: "completed",
  Stopping: "stopping",
  Stopped: "stopped",
  Failed: "failed",
  Cancelled: "cancelled",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
