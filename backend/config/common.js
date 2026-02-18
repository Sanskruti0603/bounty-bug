import jwt from "jsonwebtoken";
import GLOBALS from "./constant.js";
function generateToken(user, expiresIn = "7d") {
  return jwt.sign({ id: user._id, email: user.email }, GLOBALS.JWT_SECRET, {
    expiresIn,
  });
}

export default generateToken;
