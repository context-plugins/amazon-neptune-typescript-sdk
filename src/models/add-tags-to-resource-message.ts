import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type AddTagsToResourceMessage = {
  /**
   * The Amazon Neptune resource that the tags are added to. This value is an Amazon Resource Name
   * (ARN). For information about creating an ARN, see Constructing an Amazon Resource Name (ARN).
   */
  resourceName: string;
  /** The tags to be assigned to the Amazon Neptune resource. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addTagsToResourceMessageSchema: Schema<AddTagsToResourceMessage> =
  s.object<AddTagsToResourceMessage>(
    {
      resourceName: s.string(),
      tags: s.array(s.lazy(() => tagSchema)),
      _keysMap: {
        resourceName: "ResourceName",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
