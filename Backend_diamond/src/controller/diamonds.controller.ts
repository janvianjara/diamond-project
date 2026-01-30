import { Request, Response } from "express";
import * as diamondService from "../services/diamonds.service";

export const createDiamond = async (req: Request, res: Response) => {
  const { name, base_price } = req.body;
  const diamond = await diamondService.createDiamond(name, base_price);
  res.status(201).json(diamond);
};

export const getDiamonds = async (_req: Request, res: Response) => {
  const diamonds = await diamondService.getDiamonds();
  res.json(diamonds);
};
