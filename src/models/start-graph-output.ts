import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusCreatingSchema, type StatusCreating } from "./status-creating.js";
import {
  vectorSearchConfigurationSchema,
  type VectorSearchConfiguration,
} from "./vector-search-configuration.js";

export type StartGraphOutput = {
  /** The unique identifier of the graph. */
  id: string;
  /** The name of the graph. */
  name: string;
  /** The ARN associated with the graph. */
  arn: string;
  /** The status of the graph. */
  status?: StatusCreating;
  /** The reason that the graph has this status. */
  statusReason?: string;
  /** The time at which the graph was created. */
  createTime?: string;
  /** The number of memory-optimized Neptune Capacity Units (m-NCUs) allocated to the graph. */
  provisionedMemory?: number;
  /** The graph endpoint. */
  endpoint?: string;
  /** If true, the graph has a public endpoint, otherwise not. */
  publicConnectivity?: boolean;
  vectorSearchConfiguration?: VectorSearchConfiguration;
  /** The number of replicas for the graph. */
  replicaCount?: number;
  /** The ID of the KMS key used to encrypt and decrypt graph data. */
  kmsKeyIdentifier?: string;
  /** The ID of the snapshot from which the graph was created, if it was created from a snapshot. */
  sourceSnapshotId?: string;
  /** If true, deletion protection is enabled for the graph. */
  deletionProtection?: boolean;
  /** The build number of the graph. */
  buildNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startGraphOutputSchema: Schema<StartGraphOutput> = s.object<StartGraphOutput>(
  {
    id: s.string(),
    name: s.string(),
    arn: s.string(),
    status: s.optional(s.lazy(() => statusCreatingSchema)),
    statusReason: s.optional(s.string()),
    createTime: s.optional(s.string()),
    provisionedMemory: s.optional(s.int()),
    endpoint: s.optional(s.string()),
    publicConnectivity: s.optional(s.boolean()),
    vectorSearchConfiguration: s.optional(s.lazy(() => vectorSearchConfigurationSchema)),
    replicaCount: s.optional(s.int()),
    kmsKeyIdentifier: s.optional(s.string()),
    sourceSnapshotId: s.optional(s.string()),
    deletionProtection: s.optional(s.boolean()),
    buildNumber: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
