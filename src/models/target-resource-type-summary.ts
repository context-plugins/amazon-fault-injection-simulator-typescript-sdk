import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetResourceTypeSummary = {
  /** The resource type. */
  resourceType?: string;
  /** A description of the resource type. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetResourceTypeSummarySchema: Schema<TargetResourceTypeSummary> =
  s.object<TargetResourceTypeSummary>(
    {
      resourceType: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
