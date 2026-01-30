import { Router } from "express";
import auth from "../middleware/auth.middleware";
import role from "../middleware/role.middleware";
import * as controller from "../controller/userBids.controller";

const router = Router();

router.use(auth);
router.use(role("USER"));

router.get("/active", controller.getActiveBidsForUser);
router.post("/", controller.placeBid);
router.get("/", controller.getUserBids);
router.get("/:bidId", controller.getUserBids);

export default router;
