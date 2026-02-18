import authModel from "../model/authModel.js";
import jwt from "jsonwebtoken";
import GLOBALS from "../config/constant.js";
import Validator from "validatorjs";
function sendResponse(res, resCode, message, data) {
  const response = {
    resCode,
    message,
  };
  if (data !== null) {
    response.data = data;
  }
  res.status(resCode).json(response);
}

async function verifyToken(req, res, next) {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return sendResponse(res, Codes.UNAUTHORIZED, "Token Not Found.", null);
    }
    const token = authHeader && authHeader.split(" ")[1];

    if (token === null) {
      return sendResponse(res, 401, "No token provided", null);
    }

    let decoded = jwt.verify(token, GLOBALS.JWT_SECRET);
    req.user = decoded;

    const findUser = await authModel.findById(req.user.id);
    if (!findUser) {
      return sendResponse(
        res,
        Codes.UNAUTHORIZED,
        "User not found in DB",
        null,
      );
    }
    next();
  } catch (error) {
    return sendResponse(res, 403, "Failed to authenticate token", null);
  }
}

const checkValidationRule = (req, rules) => {
  try {
    const validate = new Validator(req, rules);
    const validator = {
      status: true,
    };
    if (validate.fails()) {
      const validateError = validate.errors.all();
      validator.status = false;

      for (const key in validateError) {
        validator.error = validateError[key][0];
        break;
      }
    }
    return validator;
  } catch (error) {
    console.log(error);
  }
};

export default { sendResponse, verifyToken, checkValidationRule };
