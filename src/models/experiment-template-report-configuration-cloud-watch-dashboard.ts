import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentTemplateReportConfigurationCloudWatchDashboard = {
  /**
   * The Amazon Resource Name (ARN) of the CloudWatch dashboard to include in the experiment report.
   */
  dashboardIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateReportConfigurationCloudWatchDashboardSchema: Schema<ExperimentTemplateReportConfigurationCloudWatchDashboard> =
  s.object<ExperimentTemplateReportConfigurationCloudWatchDashboard>(
    {
      dashboardIdentifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
