import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subnetSchema, type Subnet } from "./subnet.js";

export type DbSubnetGroup = {
  /** The name of the DB subnet group. */
  dbSubnetGroupName?: string;
  /** Provides the description of the DB subnet group. */
  dbSubnetGroupDescription?: string;
  /** Provides the VpcId of the DB subnet group. */
  vpcId?: string;
  /** Provides the status of the DB subnet group. */
  subnetGroupStatus?: string;
  /** Contains a list of Subnet elements. */
  subnets?: Subnet[];
  /** The Amazon Resource Name (ARN) for the DB subnet group. */
  dbSubnetGroupArn?: string;
  /**
   * The network types supported by the DB subnet group. Valid network types include IPV4 and DUAL.
   * A DB subnet group supports DUAL if all subnets in the group have both IPv4 and IPv6 CIDRs.
   */
  supportedNetworkTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbSubnetGroupSchema: Schema<DbSubnetGroup> = s.object<DbSubnetGroup>(
  {
    dbSubnetGroupName: s.optional(s.string()),
    dbSubnetGroupDescription: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    subnetGroupStatus: s.optional(s.string()),
    subnets: s.optional(s.array(s.lazy(() => subnetSchema))),
    dbSubnetGroupArn: s.optional(s.string()),
    supportedNetworkTypes: s.optional(s.array(s.string())),
    _keysMap: {
      dbSubnetGroupName: "DBSubnetGroupName",
      dbSubnetGroupDescription: "DBSubnetGroupDescription",
      vpcId: "VpcId",
      subnetGroupStatus: "SubnetGroupStatus",
      subnets: "Subnets",
      dbSubnetGroupArn: "DBSubnetGroupArn",
      supportedNetworkTypes: "SupportedNetworkTypes",
    },
  },
  { additionalProperties: s.json() },
);
