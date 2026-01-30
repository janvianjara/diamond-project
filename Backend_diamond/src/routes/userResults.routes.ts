import { Router } from "express";
import auth from "../middleware/auth.middleware";
import role from "../middleware/role.middleware";
import * as controller from "../controller/userResults.controller";

const router = Router();

router.use(auth);
router.use(role("USER"));

router.get("/", controller.getMyResults);

export default router;
