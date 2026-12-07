import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  targetResourceTypeParameterSchema,
  type TargetResourceTypeParameter,
} from "./target-resource-type-parameter.js";

export type TargetResourceType = {
  /** The resource type. */
  resourceType?: string;
  /** A description of the resource type. */
  description?: string;
  /** The parameters for the resource type. */
  parameters?: Record<string, TargetResourceTypeParameter>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetResourceTypeSchema: Schema<TargetResourceType> = s.object<TargetResourceType>(
  {
    resourceType: s.optional(s.string()),
    description: s.optional(s.string()),
    parameters: s.optional(
      s.record(
        s.string(),
        s.lazy(() => targetResourceTypeParameterSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
