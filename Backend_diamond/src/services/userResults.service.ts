import { BidResult, UserBid, Bid, Diamond } from "../models";

export const getResultsForUser = async (userId: string) => {
  const userBids = await UserBid.findAll({
    where: { user_id: userId },
    attributes: ["bid_id", "current_amount"],
  });
  const bidIds = userBids.map((ub) => ub.bid_id);

  if (bidIds.length === 0) return [];

  const results = await BidResult.findAll({
    where: { bid_id: bidIds },
    include: [{ model: Bid, include: [{ model: Diamond }] }],
  });

  return results.map((r) => {
    const plain = r.get({ plain: true }) as any;
    const bidData = plain.Bid ?? plain.bid;
    const userBid = userBids.find((ub) => ub.bid_id === plain.bid_id);
    const isWinner = plain.winner_user_id === userId;
    return {
      id: plain.id,
      bidId: plain.bid_id,
      outcome: isWinner ? "WIN" : "LOSE",
      winningAmount: Number(plain.winning_amount),
      userBidAmount: userBid ? Number(userBid.current_amount) : null,
      diamondName: bidData?.Diamond?.name ?? bidData?.diamond?.name,
      declaredAt: plain.declared_at ?? plain.declaredAt,
    };
  });
};
