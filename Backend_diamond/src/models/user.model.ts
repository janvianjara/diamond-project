import { DataTypes, Model } from "sequelize";
import sequelize from "./sequelize";

export class User extends Model {
  public id!: string;
  public name!: string;
  public email!: string;
  public password_hash!: string;
  public role!: "ADMIN" | "USER";
  public is_active!: boolean;
}

User.init(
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
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password_hash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("ADMIN", "USER"),
      allowNull: false,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    sequelize,          // ✅ NOW ALWAYS DEFINED
    tableName: "users",
    timestamps: false,
    paranoid: true,

    deletedAt: "deleted_at", // 🔥 MAP COLUMN

  }
);
