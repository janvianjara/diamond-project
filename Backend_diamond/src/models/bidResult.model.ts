import { DataTypes, Model } from "sequelize";
import sequelize from "./sequelize"

export class BidResult extends Model {
  public id!: string;
  public bid_id!: string;
  public winner_user_id!: string;
  public winning_amount!: number;
}

BidResult.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    bid_id: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
    },
    winner_user_id: {
      type: DataTypes.UUID,
    },
    winning_amount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "bid_results",
    timestamps: false,
    paranoid: true,

        deletedAt: "deleted_at", // 🔥 MAP COLUMN

  }
);
