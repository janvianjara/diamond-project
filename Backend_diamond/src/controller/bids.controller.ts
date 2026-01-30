import { Request, Response } from "express";
import * as bidService from "../services/bids.service";

interface AuthRequest extends Request {
  user: {
    id: string;
    [key: string]: any;
  };
}

// UUID validation helper
const isValidUUID = (str: string): boolean => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(str);
};

export const createBid = async (req: AuthRequest, res: Response) => {
  try {
    const bid = await bidService.createBid(req.body, req.user.id);
    res.status(201).json(bid);
  } catch (err: any) {
    console.error("CREATE BID ERROR:", err);
    res.status(400).json({
      message: err.message,
    });
  }
};

export const activateBid = async (req: Request, res: Response) => {
  try {
    const bidId = req.params.id as string;
    
    // Validate UUID format
    if (!isValidUUID(bidId)) {
      return res.status(400).json({ message: "Invalid bid ID format" });
    }
    
    const bid = await bidService.activateBid(bidId);
    res.json(bid);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getBids = async (_req: Request, res: Response) => {
  const bids = await bidService.getBids();
  res.json(bids);
};

export const getBidById = async (req: Request, res: Response) => {
  try {
    const bidId = req.params.id as string;
    
    // Validate UUID format to prevent "results" or "history" from reaching DB
    if (!isValidUUID(bidId)) {
      return res.status(400).json({ message: "Invalid bid ID format" });
    }
    
    const bid = await bidService.getBidById(bidId);
    if (!bid) return res.status(404).json({ message: "Bid not found" });
    res.json(bid);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};



