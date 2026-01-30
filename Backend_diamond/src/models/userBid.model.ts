import { DataTypes, Model } from "sequelize";
import sequelize from "./sequelize";

export class UserBid extends Model {
  public id!: string;
  public bid_id!: string;
  public user_id!: string;
  public current_amount!: number;
}

UserBid.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    bid_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    current_amount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "user_bids",
    timestamps: false,
    paranoid: true,

        deletedAt: "deleted_at", // 🔥 MAP COLUMN

  }
);
