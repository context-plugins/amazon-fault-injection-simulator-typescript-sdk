import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { safetyLeverStateSchema, type SafetyLeverState } from "./safety-lever-state.js";

export type SafetyLever = {
  /** The ID of the safety lever. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the safety lever. */
  arn?: string;
  state?: SafetyLeverState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const safetyLeverSchema: Schema<SafetyLever> = s.object<SafetyLever>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    state: s.optional(s.lazy(() => safetyLeverStateSchema)),
  },
  { additionalProperties: s.json() },
);
