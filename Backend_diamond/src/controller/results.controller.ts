import { Request, Response } from "express";
import * as resultService from "../services/results.service";

// UUID validation helper
const isValidUUID = (str: string): boolean => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(str);
};

export const declareResult = async (req: Request, res: Response) => {
  try {
    const bidId = req.params.bidId as string;
    
    // Validate UUID format
    if (!isValidUUID(bidId)) {
      return res.status(400).json({ message: "Invalid bid ID format" });
    }
    
    const result = await resultService.declareResult(bidId);
    const plain = result.get({ plain: true }) as any;
    res.json({ ...plain, winnerId: plain.winner_user_id });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
