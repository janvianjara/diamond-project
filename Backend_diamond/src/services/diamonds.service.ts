import { Diamond } from "../models";

export const createDiamond = async (name: string, base_price: number) => {
  return Diamond.create({ name, base_price });
};

export const getDiamonds = async () => {
  return Diamond.findAll();
};
