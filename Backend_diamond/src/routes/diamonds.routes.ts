import { Router } from "express";
import auth from "../middleware/auth.middleware";
import role from "../middleware/role.middleware";
import * as controller from "../controller/diamonds.controller";

const router = Router();

router.use(auth);
router.use(role("ADMIN"));

router.post("/", controller.createDiamond);
router.get("/", controller.getDiamonds);

export default router;
