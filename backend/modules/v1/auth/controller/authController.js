import authModule from "../module/authModule.js";
import middleware from "../../../../middleware/headerMiddleware.js";
import validation from "../validationRule.js";
import Codes from "../../../../config/statuscodes.js";
async function signup(req, res) {
  const valid = middleware.checkValidationRule(
    req.body,
    validation.signupValidation,
  );
  const request = {
    ...req.body,
  };
  if (valid) {
    return authModule.SignUp(request, res);
  }
  return middleware.sendResponse(
    res,
    Codes.VALIDATION_ERROR,
    "validation error",
    valid.error,
  );
}

async function login(req, res) {
  const valid = middleware.checkValidationRule(
    req.body,
    validation.signupValidation,
  );
  const request = {
    ...req.body,
  };
  if (valid) {
    return authModule.Login(request, res);
  }
  return middleware.sendResponse(
    res,
    Codes.VALIDATION_ERROR,
    "validation error",
    valid.error,
  );
}

async function updateUser(req, res) {
  const request = {
    userId: req.user.id,
    ...req.body,
  };
  return authModule.UpdateUser(request, res);
}

export default { signup, login, updateUser };
