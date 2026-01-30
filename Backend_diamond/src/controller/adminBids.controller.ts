import { Request, Response } from "express";
import * as service from "../services/adminBids.service";

// UUID validation helper
const isValidUUID = (str: string): boolean => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(str);
};

export const getUserBidsForBid = async (req: Request, res: Response) => {
  try {
    const bidId = req.params.id as string;
    
    // Validate UUID format to prevent "results" or "history" from reaching DB
    if (!isValidUUID(bidId)) {
      return res.status(400).json({ message: "Invalid bid ID format" });
    }
    
    const { bids, highestBid } = await service.getAllUserBidsForBid(bidId);
    const highestId = highestBid?.id ?? null;
    const mapped = bids.map((ub: any) => {
      const plain = ub.get ? ub.get({ plain: true }) : ub;
      return {
        id: plain.id,
        userId: plain.user_id,
        bidId: plain.bid_id,
        amount: Number(plain.current_amount),
        isHighest: plain.id === highestId,
        user: plain.User ?? plain.user,
        bidHistories: plain.bidHistories ?? plain.bidHistories ?? [],
      };
    });
    res.json({ bids: mapped, highestBid: highestId });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Get ALL user bids across ALL auctions (history)
export const getAllUserBidsHistory = async (_req: Request, res: Response) => {
  try {
    const bids = await service.getAllUserBidsHistory();
    res.json(bids);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Get all declared results
export const getAllResults = async (_req: Request, res: Response) => {
  try {
    const results = await service.getAllResults();
    res.json(results);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
