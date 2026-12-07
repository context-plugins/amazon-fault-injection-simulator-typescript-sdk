import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsFaultInjectionSimulatorSafetyLeversApiSchema,
  type StatusAwsFaultInjectionSimulatorSafetyLeversApi,
} from "./status-aws-fault-injection-simulator-safety-levers-api.js";

export type SafetyLeverState = {
  /** The state of the safety lever. */
  status?: StatusAwsFaultInjectionSimulatorSafetyLeversApi;
  /** The reason for the state of the safety lever. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const safetyLeverStateSchema: Schema<SafetyLeverState> = s.object<SafetyLeverState>(
  {
    status: s.optional(s.lazy(() => statusAwsFaultInjectionSimulatorSafetyLeversApiSchema)),
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
