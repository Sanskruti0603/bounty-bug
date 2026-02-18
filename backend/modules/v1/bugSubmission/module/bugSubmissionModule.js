import middleware from "../../../../middleware/headerMiddleware.js";
import bugModel from "../../../../model/bugModel.js";
import Codes from "../../../../config/statuscodes.js";
import userModel from "../../../../model/authModel.js";
import bugsolutionModel from "../../../../model/bugsolutionModel.js";
const bugSubmissionModule = {
  async SubmitSolution(req, res) {
    try {
      const { bugId, descriptionOfFix, bugSolutionSubmittedId, proof } = req;
      if (!bugId || !descriptionOfFix || !bugSolutionSubmittedId || !proof) {
        return middleware.sendResponse(
          res,
          Codes.BAD_REQUEST,
          "Required field not found",
          null,
        );
      }

      const bugSubmittedBy = await userModel.findById(bugSolutionSubmittedId);
      if (!bugSubmittedBy) {
        return middleware.sendResponse(
          res,
          Codes.NOT_FOUND,
          "User not found",
          null,
        );
      }

      let param = {
        bugSolutionSubmittedId,
        bugId,
        descriptionOfFix,
        proof,
        status: "pending",
      };

      let newSolution = await bugsolutionModel.create(param);
      if (newSolution) {
        return middleware.sendResponse(
          res,
          Codes.SUCCESS,
          "solution is added",
          newSolution,
        );
      }

      return middleware.sendResponse(
        res,
        Codes.ERROR,
        "solution not added",
        null,
      );
    } catch (error) {
      console.log(error);
      return middleware.sendResponse(
        res,
        Codes.INTERNAL_ERROR,
        "Internal error",
        error,
      );
    }
  },

  async GetSolutionsByBugId(req, res) {
    try {
      const { bugId, userId } = req;

      if (!bugId) {
        return middleware.sendResponse(
          res,
          Codes.BAD_REQUEST,
          "Bug id not found",
          null,
        );
      }

      const bug = await bugModel.findById(bugId);

      if (!bug) {
        return middleware.sendResponse(
          res,
          Codes.NOT_FOUND,
          "Bug  not found",
          null,
        );
      }

      // 2️⃣ Check if logged-in user is bug creator
      if (bug.bugCreatorId.toString() !== userId) {
        return middleware.sendResponse(
          res,
          Codes.UNAUTHORIZED,
          "unauthorized to view",
          null,
        );
      }

      const solutions = await bugsolutionModel
        .find({ bugId })
        .populate("bugSolutionSubmittedId", "firstName lastName email");

      return middleware.sendResponse(
        res,
        Codes.SUCCESS,
        "Solutions:",
        solutions,
      );
    } catch (error) {
      console.log(error);
      return middleware.sendResponse(
        res,
        Codes.INTERNAL_ERROR,
        "Internal error",
        error,
      );
    }
  },
};

export default bugSubmissionModule;
