import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentReportConfigurationCloudWatchDashboardSchema,
  type ExperimentReportConfigurationCloudWatchDashboard,
} from "./experiment-report-configuration-cloud-watch-dashboard.js";

export type ExperimentReportConfigurationDataSources = {
  /** The CloudWatch dashboards to include as data sources in the experiment report. */
  cloudWatchDashboards?: ExperimentReportConfigurationCloudWatchDashboard[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentReportConfigurationDataSourcesSchema: Schema<ExperimentReportConfigurationDataSources> =
  s.object<ExperimentReportConfigurationDataSources>(
    {
      cloudWatchDashboards: s.optional(
        s.array(s.lazy(() => experimentReportConfigurationCloudWatchDashboardSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
