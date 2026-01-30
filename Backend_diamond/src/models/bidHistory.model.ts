import { DataTypes, Model } from "sequelize";
import sequelize from "./sequelize";

export class BidHistory extends Model {
  public id!: string;
}

BidHistory.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    user_bid_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    old_amount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
    new_amount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "bid_history",
    timestamps: false,
    paranoid: true,

        deletedAt: "deleted_at", // 🔥 MAP COLUMN

  }
);
