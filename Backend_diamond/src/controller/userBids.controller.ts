import { Request, Response } from "express";
import { Op } from "sequelize";
import * as userBidService from "../services/userBids.service";
import { Bid, Diamond, UserBid } from "../models";

interface AuthRequest extends Request {
  user: {
    id: string;
    [key: string]: any;
  };
}

export const getActiveBidsForUser = async (req: AuthRequest, res: Response) => {
  try {
    const now = new Date();
    const userId = req.user?.id;

    console.log("ACTIVE BIDS - User ID:", userId, "Time:", now.toISOString());

    // Get all ACTIVE bids where end_time is in the future
    const bids = await Bid.findAll({
      where: {
        status: "ACTIVE",
        end_time: { [Op.gte]: now },
      },
      include: [{ model: Diamond }],
      order: [["end_time", "ASC"]],
    });

    console.log("ACTIVE BIDS - Found", bids.length, "bids");

    // Get user's bids for these auctions
    const bidIds = bids.map((b) => b.id);
    let userBidMap = new Map<string, number>();
    
    if (bidIds.length > 0 && userId) {
      const userBidsList = await UserBid.findAll({
        where: { bid_id: bidIds, user_id: userId },
        attributes: ["bid_id", "current_amount"],
      });
      userBidMap = new Map(userBidsList.map((ub) => [ub.bid_id, Number(ub.current_amount)]));
    }

    // Format response
    const result = bids.map((bid) => {
      const bidPlain = bid.get({ plain: true }) as any;
      const diamond = bidPlain.Diamond ?? bidPlain.diamond;
      return {
        id: bidPlain.id,
        diamond_id: bidPlain.diamond_id,
        diamond: diamond ? { id: diamond.id, name: diamond.name, base_price: diamond.base_price } : null,
        base_bid_price: bidPlain.base_bid_price,
        start_time: bidPlain.start_time,
        end_time: bidPlain.end_time,
        status: bidPlain.status,
        userBidAmount: userBidMap.get(bidPlain.id) ?? null,
      };
    });

    console.log("ACTIVE BIDS - Returning", result.length, "results");
    res.json(result);
  } catch (error: any) {
    console.error("ACTIVE BIDS ERROR:", error?.message ?? error);
    res.status(500).json({ message: "Failed to fetch active bids", error: error?.message });
  }
};
export const placeBid = async (req: AuthRequest, res: Response) => {
  try {
    const bidId = req.body.bid_id ?? req.body.bidId;
    const { amount } = req.body;
    if (!bidId || amount == null) {
      return res.status(400).json({ message: "bid_id/bidId and amount are required" });
    }

    const result = await userBidService.placeOrUpdateBid(
      req.user.id,
      bidId,
      amount
    );

    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getUserBids = async (req: AuthRequest, res: Response) => {
  const bids = await userBidService.getUserBids(
    req.user.id,
    req.params.bidId as string
  );
  res.json(bids);
};
