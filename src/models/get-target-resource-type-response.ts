import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetResourceTypeSchema, type TargetResourceType } from "./target-resource-type.js";

export type GetTargetResourceTypeResponse = {
  targetResourceType?: TargetResourceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTargetResourceTypeResponseSchema: Schema<GetTargetResourceTypeResponse> =
  s.object<GetTargetResourceTypeResponse>(
    {
      targetResourceType: s.optional(s.lazy(() => targetResourceTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
