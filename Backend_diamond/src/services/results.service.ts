import { Bid, UserBid, BidResult } from "../models";

export const declareResult = async (bidId: string) => {
  const bid = await Bid.findByPk(bidId);

  if (!bid) throw new Error("Bid not found");

  const now = new Date();
  if (now <= bid.end_time) {
    throw new Error("Result can be declared only after bid end time");
  }

  if (bid.status === "ACTIVE") {
    bid.status = "CLOSED";
    await bid.save();
  } else if (bid.status !== "CLOSED") {
    throw new Error("Bid must be ACTIVE or CLOSED to declare result");
  }

  const existing = await BidResult.findOne({ where: { bid_id: bidId } });
  if (existing) {
    throw new Error("Result already declared");
  }

  const highestBid = await UserBid.findOne({
    where: { bid_id: bidId },
    order: [["current_amount", "DESC"]],
  });

  if (!highestBid) {
    throw new Error("No bids placed");
  }

  return BidResult.create({
    bid_id: bidId,
    winner_user_id: highestBid.user_id,
    winning_amount: highestBid.current_amount,
  });
};
