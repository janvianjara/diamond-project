import { Request, Response } from "express";
import * as userResultsService from "../services/userResults.service";

interface AuthRequest extends Request {
  user: { id: string; [key: string]: any };
}

export const getMyResults = async (req: AuthRequest, res: Response) => {
  try {
    const results = await userResultsService.getResultsForUser(req.user.id);
    res.json(results);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
