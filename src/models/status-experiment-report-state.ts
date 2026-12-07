import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the experiment report generation. */
export const StatusExperimentReportState = {
  Pending: "pending",
  Running: "running",
  Completed: "completed",
  Cancelled: "cancelled",
  Failed: "failed",
} as const;
export type StatusExperimentReportState =
  | (typeof StatusExperimentReportState)[keyof typeof StatusExperimentReportState]
  | (string & {});

export const statusExperimentReportStateSchema: EnumSchema<StatusExperimentReportState> =
  s.enumOf<StatusExperimentReportState>(StatusExperimentReportState);
