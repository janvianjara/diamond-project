import { Router } from "express";
import auth from "../middleware/auth.middleware";
import role from "../middleware/role.middleware";
import { getUserBidsForBid } from "../controller/adminBids.controller";

const router = Router();

router.use(auth);
router.use(role("ADMIN"));

router.get("/bids/:bidId/user-bids", getUserBidsForBid);

export default router;
