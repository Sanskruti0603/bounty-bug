import express from "express";
const router = express.Router();
import authController from "../controller/authController.js";
import middleware from "../../../../middleware/headerMiddleware.js"

router.post("/signup", authController.signup);
router.post("/login", authController.login);
router.post("/update-user", middleware.verifyToken, authController.updateUser);

export default router;
