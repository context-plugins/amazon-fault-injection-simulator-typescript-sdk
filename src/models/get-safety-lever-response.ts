import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { safetyLeverSchema, type SafetyLever } from "./safety-lever.js";

export type GetSafetyLeverResponse = {
  safetyLever?: SafetyLever;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSafetyLeverResponseSchema: Schema<GetSafetyLeverResponse> = s.object<GetSafetyLeverResponse>(
  {
    safetyLever: s.optional(s.lazy(() => safetyLeverSchema)),
  },
  { additionalProperties: s.json() },
);
