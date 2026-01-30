import { Bid, Diamond } from "../models";

export const createBid = async (data: any, adminId: string) => {
  const diamond = await Diamond.findByPk(data.diamond_id);
  if (!diamond) throw new Error("Diamond not found");

  return Bid.create({
    ...data,
    status: "DRAFT",
    created_by: adminId,
  });
};

export const activateBid = async (bidId: string) => {
  const bid = await Bid.findByPk(bidId);

  if (!bid) {
    throw new Error("Bid not found");
  }

  if (bid.status !== "DRAFT") {
    throw new Error("Only DRAFT bids can be activated");
  }

  const now = new Date();

  if (now < bid.start_time) {
    throw new Error("Bid start time has not arrived yet");
  }

  bid.status = "ACTIVE";
  await bid.save();

  return bid;
};
export const getBids = async () => {
  const bids = await Bid.findAll({ include: [Diamond] });
  return bids.map((b) => {
    const plain = b.get({ plain: true }) as any;
    return {
      ...plain,
      diamond: plain.Diamond ?? plain.diamond,
    };
  });
};

export const getBidById = async (bidId: string) => {
  const bid = await Bid.findByPk(bidId, { include: [Diamond] });
  if (!bid) return null;
  const plain = bid.get({ plain: true }) as any;
  return {
    ...plain,
    diamond: plain.Diamond ?? plain.diamond,
  };
};
