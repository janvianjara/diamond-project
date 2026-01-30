import { DataTypes, Model } from "sequelize";
import { sequelize } from "./index";

export class Diamond extends Model {
  public id!: string;
  public name!: string;
  public base_price!: number;
}

Diamond.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    base_price: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "diamonds",
    timestamps: false,
    paranoid: true,

        deletedAt: "deleted_at", // 🔥 MAP COLUMN

  }
);
