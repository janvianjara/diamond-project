import { Router } from "express";
import auth from "../middleware/auth.middleware";
import role from "../middleware/role.middleware";
import * as controller from "../controller/bids.controller";
import { getUserBidsForBid, getAllUserBidsHistory, getAllResults } from "../controller/adminBids.controller";

const router = Router();

router.use(auth);
router.use(role("ADMIN"));

router.get("/", controller.getBids);
router.get("/history", getAllUserBidsHistory);  // Must be before /:id
router.get("/results", getAllResults);  // Must be before /:id
router.get("/:id/user-bids", getUserBidsForBid);
router.get("/:id", controller.getBidById);  // This MUST be last
router.post("/", controller.createBid);
router.patch("/:id/activate", controller.activateBid);

export default router;
