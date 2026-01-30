import sequelize from "./sequelize";

// import models (this EXECUTES Model.init)
import { User } from "./user.model";
import { Diamond } from "./diamond.model";
import { Bid } from "./bid.model";
import { UserBid } from "./userBid.model";
import { BidHistory } from "./bidHistory.model";
import { BidResult } from "./bidResult.model";

// associations
User.hasMany(Bid, { foreignKey: "created_by" });
Bid.belongsTo(User, { foreignKey: "created_by" });

Diamond.hasMany(Bid, { foreignKey: "diamond_id" });
Bid.belongsTo(Diamond, { foreignKey: "diamond_id" });

Bid.hasMany(UserBid, { foreignKey: "bid_id", as: "userBids" });
UserBid.belongsTo(Bid, { foreignKey: "bid_id" });

User.hasMany(UserBid, { foreignKey: "user_id" });
UserBid.belongsTo(User, { foreignKey: "user_id" });

UserBid.hasMany(BidHistory, { foreignKey: "user_bid_id", as: "bidHistories" });
BidHistory.belongsTo(UserBid, { foreignKey: "user_bid_id" });

Bid.hasOne(BidResult, { foreignKey: "bid_id" });
BidResult.belongsTo(Bid, { foreignKey: "bid_id" });

// Winner association
User.hasMany(BidResult, { foreignKey: "winner_user_id" });
BidResult.belongsTo(User, { foreignKey: "winner_user_id", as: "winner" });

// init DB
export const initDb = async () => {
  await sequelize.authenticate();
  console.log("✅ Database connected");
};

export {
  sequelize,
  User,
  Diamond,
  Bid,
  UserBid,
  BidHistory,
  BidResult,
};
