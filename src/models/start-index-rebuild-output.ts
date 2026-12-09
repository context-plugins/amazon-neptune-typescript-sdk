import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scopeStartIndexRebuildOutputSchema,
  type ScopeStartIndexRebuildOutput,
} from "./scope-start-index-rebuild-output.js";
import {
  statusStartIndexRebuildOutputSchema,
  type StatusStartIndexRebuildOutput,
} from "./status-start-index-rebuild-output.js";
import {
  writeBufferSizeStartIndexRebuildOutputSchema,
  type WriteBufferSizeStartIndexRebuildOutput,
} from "./write-buffer-size-start-index-rebuild-output.js";

export type StartIndexRebuildOutput = {
  /** The current status of the rebuild operation. See RebuildStatus for possible values. */
  status: StatusStartIndexRebuildOutput;
  /**
   * The unique identifier for the index rebuild job. Use this ID with the GetIndexRebuildStatus
   * operation to check the progress of the rebuild.
   */
  rebuildId: string;
  /**
   * The scope of the rebuild operation that was requested. See Scope for possible values: ALL,
   * QUADS, or DICTIONARIES.
   */
  scope: ScopeStartIndexRebuildOutput;
  /**
   * The effective concurrency used for this rebuild. This is the value supplied in the request,
   * capped at the number of vCPUs on the writer instance.
   */
  concurrency: number;
  /**
   * The WriteBufferSize applied to this rebuild. See the WriteBufferSize enum for possible values.
   */
  writeBufferSize: WriteBufferSizeStartIndexRebuildOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startIndexRebuildOutputSchema: Schema<StartIndexRebuildOutput> =
  s.object<StartIndexRebuildOutput>(
    {
      status: statusStartIndexRebuildOutputSchema,
      rebuildId: s.string(),
      scope: scopeStartIndexRebuildOutputSchema,
      concurrency: s.int(),
      writeBufferSize: writeBufferSizeStartIndexRebuildOutputSchema,
    },
    { additionalProperties: s.json() },
  );
