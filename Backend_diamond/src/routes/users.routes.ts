import { Router } from "express";
import auth from "../middleware/auth.middleware";
import role from "../middleware/role.middleware";
import usersController from "../controller/users.controller";

const router = Router();

router.use(auth);
router.use(role("ADMIN"));

router.post("/", usersController.createUser);
router.get("/", usersController.getUsers);
router.patch("/:id", usersController.updateUserStatus);

export default router;
