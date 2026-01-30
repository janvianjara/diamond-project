import { UserBid, User, BidHistory, Bid, Diamond, BidResult } from "../models";

export const getAllUserBidsForBid = async (bidId: string) => {
  const bids = await UserBid.findAll({
    where: { bid_id: bidId },
    include: [
      {
        model: User,
        attributes: ["id", "name", "email"],
      },
      {
        model: BidHistory,
        as: "bidHistories",
        attributes: ["id", "old_amount", "new_amount", "user_bid_id"],
        required: false,
      },
    ],
    order: [["current_amount", "DESC"]],
  });

  if (bids.length === 0) {
    return { bids: [], highestBid: null };
  }

  return {
    bids,
    highestBid: bids[0], // first is highest due to DESC
  };
};

// Get ALL user bids across ALL auctions (for admin history view)
export const getAllUserBidsHistory = async () => {
  const bids = await UserBid.findAll({
    include: [
      {
        model: User,
        attributes: ["id", "name", "email"],
      },
      {
        model: Bid,
        include: [{ model: Diamond, attributes: ["id", "name"] }],
      },
      {
        model: BidHistory,
        as: "bidHistories",
        attributes: ["id", "old_amount", "new_amount", "user_bid_id"],
        required: false,
      },
    ],
    order: [["id", "DESC"]],
  });

  return bids.map((ub: any) => {
    const plain = ub.get ? ub.get({ plain: true }) : ub;
    const bidData = plain.Bid ?? plain.bid;
    const diamondData = bidData?.Diamond ?? bidData?.diamond;
    return {
      id: plain.id,
      userId: plain.user_id,
      bidId: plain.bid_id,
      amount: Number(plain.current_amount),
      user: plain.User ?? plain.user,
      diamondName: diamondData?.name ?? "Unknown",
      bidStatus: bidData?.status ?? "Unknown",
      bidEndTime: bidData?.end_time,
      bidHistories: plain.bidHistories ?? [],
    };
  });
};

// Get all declared results (for admin)
export const getAllResults = async () => {
  const results = await BidResult.findAll({
    include: [
      {
        model: Bid,
        include: [{ model: Diamond }],
      },
      {
        model: User,
        as: "winner",
        attributes: ["id", "name", "email"],
      },
    ],
    order: [["id", "DESC"]],
  });

  return results.map((r: any) => {
    const plain = r.get ? r.get({ plain: true }) : r;
    const bidData = plain.Bid ?? plain.bid;
    const diamondData = bidData?.Diamond ?? bidData?.diamond;
    return {
      id: plain.id,
      bidId: plain.bid_id,
      diamondName: diamondData?.name ?? "Unknown",
      winnerUserId: plain.winner_user_id,
      winnerName: plain.winner?.name ?? plain.winner?.email ?? "Unknown",
      winningAmount: Number(plain.winning_amount),
      declaredAt: plain.declared_at,
    };
  });
};
