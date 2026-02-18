import bugModule from "../module/bugModule.js";
import middleware from "../../../../middleware/headerMiddleware.js";
import validation from "../validationRule.js";
import Codes from "../../../../config/statuscodes.js";
async function createBug(req, res) {
  const valid = middleware.checkValidationRule(
    req.body,
    validation.signupValidation,
  );
  const request = {
    ...req.body,
    bugCreatorId: req.user.id,
  };
  if (valid) {
    return bugModule.CreateBug(request, res);
  }
  return middleware.sendResponse(
    res,
    Codes.VALIDATION_ERROR,
    "validation error",
    valid.error,
  );
}

async function getAllBugs(req, res) {
  const request = {
    ...req.body,
  };
  return bugModule.GetAllBugs(request, res);
}
async function getBugById(req, res) {
  const request = {
    ...req.body,
    ...req.params,
  };
  return bugModule.GetBugById(request, res);
}

async function approveRejectSolution(req, res) {
  const request = {
    ...req.body,
    userId: req.user.id,
    ...req.params,
  };

  return bugModule.ApproveRejectSolution(request, res);
}
async function getMyBugs(req, res) {
  const request = {
    ...req.body,
    userId: req.user.id,
    
  };

  return bugModule.GetMyBugs(request, res);
}

export default { createBug, getAllBugs, getBugById, approveRejectSolution,getMyBugs };
