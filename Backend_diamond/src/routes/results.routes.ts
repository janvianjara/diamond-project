import { Router } from "express";

import auth from "../middleware/auth.middleware";
import role from "../middleware/role.middleware";
import * as controller from "../controller/results.controller";
const router = Router();

router.use(auth);
router.use(role("ADMIN"));


router.post("/bids/:bidId/declare-result", auth,controller.declareResult);

export default router;
