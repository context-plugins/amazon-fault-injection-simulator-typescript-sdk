import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentReportConfigurationCloudWatchDashboard = {
  /**
   * The Amazon Resource Name (ARN) of the CloudWatch dashboard to include in the experiment report.
   */
  dashboardIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentReportConfigurationCloudWatchDashboardSchema: Schema<ExperimentReportConfigurationCloudWatchDashboard> =
  s.object<ExperimentReportConfigurationCloudWatchDashboard>(
    {
      dashboardIdentifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
