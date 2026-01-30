import sequelize from "../models/sequelize";
import { Bid, UserBid, BidHistory, Diamond } from "../models";

export const placeOrUpdateBid = async (
  userId: string,
  bidId: string,
  amount: number
) => {
  return sequelize.transaction(async (t) => {
    const bid = await Bid.findByPk(bidId, { transaction: t });

    if (!bid) throw new Error("Bid not found");
    if (bid.status !== "ACTIVE") throw new Error("Bid is not active");

    const now = new Date();
    if (now > bid.end_time) {
      bid.status = "CLOSED";
      await bid.save({ transaction: t });
      throw new Error("Bid has ended");
    }

    if (amount < Number(bid.base_bid_price)) {
      throw new Error("Amount is below base bid price");
    }

    const existingBid = await UserBid.findOne({
      where: { user_id: userId, bid_id: bidId },
      transaction: t,
      lock: t.LOCK.UPDATE,
    });

    if (!existingBid) {
      return UserBid.create(
        {
          user_id: userId,
          bid_id: bidId,
          current_amount: amount,
        },
        { transaction: t }
      );
    }

    await BidHistory.create(
      {
        user_bid_id: existingBid.id,
        old_amount: existingBid.current_amount,
        new_amount: amount,
      },
      { transaction: t }
    );

    existingBid.current_amount = amount;
    await existingBid.save({ transaction: t });

    return existingBid;
  });
};

export const getUserBids = async (userId: string, bidId?: string) => {
  const where: any = { user_id: userId };
  if (bidId) {
    where.bid_id = bidId;
  }

  return UserBid.findAll({
    where,
    include: [
      { model: Bid, include: [{ model: Diamond }] },
      { model: BidHistory, as: "bidHistories", required: false },
    ],
    order: [["id", "DESC"]],
  });
};
