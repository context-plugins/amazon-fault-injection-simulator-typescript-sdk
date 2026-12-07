import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentTemplateTargetInputFilterSchema,
  type ExperimentTemplateTargetInputFilter,
} from "./experiment-template-target-input-filter.js";

export type CreateExperimentTemplateTargetInput = {
  /** The resource type. The resource type must be supported for the specified action. */
  resourceType: string;
  /** The Amazon Resource Names (ARNs) of the resources. */
  resourceArns?: string[];
  /** The tags for the target resources. */
  resourceTags?: Record<string, string>;
  /** The filters to apply to identify target resources using specific attributes. */
  filters?: ExperimentTemplateTargetInputFilter[];
  /**
   * Scopes the identified resources to a specific count of the resources at random, or a percentage
   * of the resources. All identified resources are included in the target. ALL - Run the action on
   * all identified targets. This is the default. COUNT(n) - Run the action on the specified number
   * of targets, chosen from the identified targets at random. For example, COUNT(1) selects one of
   * the targets. PERCENT(n) - Run the action on the specified percentage of targets, chosen from
   * the identified targets at random. For example, PERCENT(25) selects 25% of the targets.
   */
  selectionMode: string;
  /** The resource type parameters. */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createExperimentTemplateTargetInputSchema: Schema<CreateExperimentTemplateTargetInput> =
  s.object<CreateExperimentTemplateTargetInput>(
    {
      resourceType: s.string(),
      resourceArns: s.optional(s.array(s.string())),
      resourceTags: s.optional(s.record(s.string(), s.string())),
      filters: s.optional(s.array(s.lazy(() => experimentTemplateTargetInputFilterSchema))),
      selectionMode: s.string(),
      parameters: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
