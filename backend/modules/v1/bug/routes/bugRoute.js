import express from "express";
const router = express.Router();
import bugController from "../controller/bugController.js";
import middleware from "../../../../middleware/headerMiddleware.js";

router.post("/create-bug", middleware.verifyToken, bugController.createBug);
router.post("/get-all-bugs", bugController.getAllBugs);
router.post("/get-my-bugs",middleware.verifyToken, bugController.getMyBugs);
router.post("/get-bug-byId/:bugId", bugController.getBugById);
router.post("/approve-reject-solution/:solutionId",middleware.verifyToken,bugController.approveRejectSolution)

export default router;
