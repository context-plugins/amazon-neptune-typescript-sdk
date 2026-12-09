import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterSnapshotAttribute = {
  /**
   * The name of the manual DB cluster snapshot attribute. The attribute named restore refers to the
   * list of Amazon accounts that have permission to copy or restore the manual DB cluster snapshot.
   * For more information, see the ModifyDBClusterSnapshotAttribute API action.
   */
  attributeName?: string;
  /**
   * The value(s) for the manual DB cluster snapshot attribute. If the AttributeName field is set to
   * restore, then this element returns a list of IDs of the Amazon accounts that are authorized to
   * copy or restore the manual DB cluster snapshot. If a value of all is in the list, then the
   * manual DB cluster snapshot is public and available for any Amazon account to copy or restore.
   */
  attributeValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterSnapshotAttributeSchema: Schema<DbClusterSnapshotAttribute> =
  s.object<DbClusterSnapshotAttribute>(
    {
      attributeName: s.optional(s.string()),
      attributeValues: s.optional(s.array(s.string())),
      _keysMap: {
        attributeName: "AttributeName",
        attributeValues: "AttributeValues",
      },
    },
    { additionalProperties: s.json() },
  );
