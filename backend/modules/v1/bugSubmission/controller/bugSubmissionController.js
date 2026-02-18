import bugSubmissionModule from "../module/bugSubmissionModule.js";
import bugSubmissionModel from "../../../../model/bugsolutionModel.js";
import middleware from "../../../../middleware/headerMiddleware.js";
import validation from "../validationRule.js";
import Codes from "../../../../config/statuscodes.js";
async function submitSolution(req, res) {
  const valid = middleware.checkValidationRule(
    req.body,
    validation.signupValidation,
  );
  const request = {
    ...req.body,
    bugSolutionSubmittedId: req.user.id,
    ...req.params,
  };
  if (valid) {
    return bugSubmissionModule.SubmitSolution(request, res);
  }
  return middleware.sendResponse(
    res,
    Codes.VALIDATION_ERROR,
    "validation error",
    valid.error,
  );
}

async function getSolutionsByBugId(req,res) {
  const request = {
    ...req.body,
    ...req.params,
    userId:req.user.id
  }

  return bugSubmissionModule.GetSolutionsByBugId(request,res)
}

export default { submitSolution,getSolutionsByBugId };
