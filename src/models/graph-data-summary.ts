import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { edgeStructureSchema, type EdgeStructure } from "./edge-structure.js";
import { nodeStructureSchema, type NodeStructure } from "./node-structure.js";

export type GraphDataSummary = {
  /** The number of nodes in the graph. */
  numNodes?: number;
  /** The number of edges in the graph. */
  numEdges?: number;
  /** The number of distinct node labels in the graph. */
  numNodeLabels?: number;
  /** The number of unique edge labels in the graph. */
  numEdgeLabels?: number;
  /** A list of distinct node labels in the graph. */
  nodeLabels?: string[];
  /** A list of the edge labels in the graph. */
  edgeLabels?: string[];
  /** The number of distinct node properties in the graph. */
  numNodeProperties?: number;
  /** The number of edge properties in the graph. */
  numEdgeProperties?: number;
  /**
   * A list of the distinct node properties in the graph, along with the count of nodes where each
   * property is used.
   */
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
  nodeStructures?: NodeStructure[];
  /**
   * This field is only present when the requested mode is DETAILED. It contains a list of edge
   * structures.
   */
  edgeStructures?: EdgeStructure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const graphDataSummarySchema: Schema<GraphDataSummary> = s.object<GraphDataSummary>(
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
    nodeStructures: s.optional(s.array(s.lazy(() => nodeStructureSchema))),
    edgeStructures: s.optional(s.array(s.lazy(() => edgeStructureSchema))),
  },
  { additionalProperties: s.json() },
);
