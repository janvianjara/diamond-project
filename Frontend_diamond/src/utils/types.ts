/** Shared domain types for Diamond Bidding System */

export type UserRole = "ADMIN" | "USER";

export interface User {
  id: string;
  name?: string;
  email: string;
  role: UserRole;
  is_active?: boolean;
}

export interface Diamond {
  id: string;
  name: string;
  description?: string;
  basePrice: number;
  imageUrl?: string;
  createdAt: string;
}

/** Bid status: DRAFT (created), ACTIVE (started), CLOSED (ended) */
export type BidStatus = "DRAFT" | "ACTIVE" | "CLOSED";

/** A bid session for a diamond (admin creates/activates). Matches Sequelize Bid model; API may return snake_case. */
export interface Bid {
  id: string;
  diamondId?: string;
  diamond_id?: string;
  diamond?: Diamond;
  base_bid_price?: number;
  baseBidPrice?: number;
  startTime?: string;
  start_time?: string;
  endTime?: string;
  end_time?: string;
  status: BidStatus;
  createdAt?: string;
  created_by?: string;
  /** Set by backend after declare result */
  resultDeclared?: boolean;
  winnerId?: string;
}

/** A user's bid in a bid session. Backend may set isHighest. */
export interface UserBid {
  id: string;
  bidId: string;
  userId: string;
  amount: number;
  placedAt: string;
  /** When true, backend marks this as the highest bid (do not compute on frontend) */
  isHighest?: boolean;
  /** Set after result declared: WIN / LOSE */
  outcome?: "WIN" | "LOSE";
  /** Optional: backend may include for display */
  diamondName?: string;
  endTime?: string;
}

/** Result for a user in a closed bid (WIN / LOSE). Backend controls all fields. */
export interface BidResult {
  id: string;
  bidId: string;
  userId: string;
  outcome: "WIN" | "LOSE";
  userBidAmount?: number;
  declaredAt: string;
  /** Optional: backend may include for display */
  diamondName?: string;
  winningAmount?: number;
}
