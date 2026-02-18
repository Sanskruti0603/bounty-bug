import express from "express";
const router = express.Router();
import bugSubmissionController from "../controller/bugSubmissionController.js";
import middleware from "../../../../middleware/headerMiddleware.js";

router.post(
  "/submit-solution/:bugId",
  middleware.verifyToken,
  bugSubmissionController.submitSolution,
);
router.post(
  "/get-solutions/:bugId",
  middleware.verifyToken,
  bugSubmissionController.getSolutionsByBugId,
);

export default router;
