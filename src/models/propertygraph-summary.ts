import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { neptuneDbEdgeStructureSchema, type NeptuneDbEdgeStructure } from "./neptune-db-edge-structure.js";
import { neptuneDbNodeStructureSchema, type NeptuneDbNodeStructure } from "./neptune-db-node-structure.js";

export type PropertygraphSummary = {
  /** The number of nodes in the graph. */
  numNodes?: number;
  /** The number of edges in the graph. */
  numEdges?: number;
  /** The number of distinct node labels in the graph. */
  numNodeLabels?: number;
  /** The number of distinct edge labels in the graph. */
  numEdgeLabels?: number;
  /** A list of the distinct node labels in the graph. */
  nodeLabels?: string[];
  /** A list of the distinct edge labels in the graph. */
  edgeLabels?: string[];
  /**
   * A list of the distinct node properties in the graph, along with the count of nodes where each
   * property is used.
   */
  numNodeProperties?: number;
  /** The number of distinct edge properties in the graph. */
  numEdgeProperties?: number;
  /** The number of distinct node properties in the graph. */
  nodeProperties?: number[];
  /**
   * A list of the distinct edge properties in the graph, along with the count of edges where each
   * property is used.
   */
  edgeProperties?: number[];
  /** The total number of usages of all node properties. */
  totalNodePropertyValues?: number;
  /** The total number of usages of all edge properties. */
  totalEdgePropertyValues?: number;
  /**
   * This field is only present when the requested mode is DETAILED. It contains a list of node
   * structures.
   */
  nodeStructures?: NeptuneDbNodeStructure[];
  /**
   * This field is only present when the requested mode is DETAILED. It contains a list of edge
   * structures.
   */
  edgeStructures?: NeptuneDbEdgeStructure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertygraphSummarySchema: Schema<PropertygraphSummary> = s.object<PropertygraphSummary>(
  {
    numNodes: s.optional(s.int()),
    numEdges: s.optional(s.int()),
    numNodeLabels: s.optional(s.int()),
    numEdgeLabels: s.optional(s.int()),
    nodeLabels: s.optional(s.array(s.string())),
    edgeLabels: s.optional(s.array(s.string())),
    numNodeProperties: s.optional(s.int()),
    numEdgeProperties: s.optional(s.int()),
    nodeProperties: s.optional(s.array(s.int())),
    edgeProperties: s.optional(s.array(s.int())),
    totalNodePropertyValues: s.optional(s.int()),
    totalEdgePropertyValues: s.optional(s.int()),
    nodeStructures: s.optional(s.array(s.lazy(() => neptuneDbNodeStructureSchema))),
    edgeStructures: s.optional(s.array(s.lazy(() => neptuneDbEdgeStructureSchema))),
  },
  { additionalProperties: s.json() },
);
