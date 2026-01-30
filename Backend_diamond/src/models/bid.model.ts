import { DataTypes, Model } from "sequelize";
import sequelize from "./sequelize";

export class Bid extends Model {
  public id!: string;
  public diamond_id!: string;
  public base_bid_price!: number;
  public start_time!: Date;
  public end_time!: Date;
  public status!: "DRAFT" | "ACTIVE" | "CLOSED";
  public created_by?: string;
}

Bid.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    diamond_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    base_bid_price: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
    start_time: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    end_time: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("DRAFT", "ACTIVE", "CLOSED"),
      defaultValue: "DRAFT",
    },
    created_by: {
      type: DataTypes.UUID,
    },
  },
  {
    sequelize,
    tableName: "bids",
    timestamps: false,
    paranoid: true,
deletedAt: "deleted_at",


  }
);
