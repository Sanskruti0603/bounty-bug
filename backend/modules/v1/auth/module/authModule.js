import middleware from "../../../../middleware/headerMiddleware.js";
import authModel from "../../../../model/authModel.js";
import bcrypt from "bcryptjs";
import Codes from "../../../../config/statuscodes.js";
import generateToken from "../../../../config/common.js";
const authModule = {
  SignUp: async (req, res) => {
    try {
      const { firstName, lastName, email, phone, password } = req;
      if (!firstName || !lastName || !email || !phone || !password) {
        return middleware.sendResponse(
          res,
          Codes.NOT_FOUND,
          "required field missing",
          null,
        );
      }

      const findEmail = await authModel.findOne({ email: email });
      if (findEmail) {
        return middleware.sendResponse(
          res,
          Codes.ALREADY_EXISTS,
          "Email is already exists",
          null,
        );
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      let param = {
        firstName,
        lastName,
        email,
        password: hashedPassword,
        phone,
      };

      let newUser = await authModel.create(param);
      if (!newUser) {
        return middleware.sendResponse(
          res,
          Codes.BAD_REQUEST,
          "User not created",
          null,
        );
      }

      return middleware.sendResponse(
        res,
        Codes.SUCCESS,
        "User  created",
        newUser,
      );
    } catch (error) {
      console.log(error);
      return middleware.sendResponse(
        res,
        Codes.INTERNAL_ERROR,
        "Internal error",
        null,
      );
    }
  },

  Login: async (req, res) => {
    try {
      const { email, password } = req;
      if (!email || !password) {
        return middleware.sendResponse(
          res,
          Codes.NOT_FOUND,
          "required field missing",
          null,
        );
      }

      const user = await authModel.findOne({ email: email });
      if (!user) {
        return middleware.sendResponse(
          res,
          Codes.NOT_FOUND,
          "User not found",
          null,
        );
      }

      const isPasswordSame = await bcrypt.compare(password, user.password);
      if (!isPasswordSame) {
        return middleware.sendResponse(
          res,
          Codes.UNAUTHORIZED,
          "Password not match",
          null,
        );
      }

      const token = generateToken(user);
      let param = {
        token: token,
        isLoggedIn: "1",
      };

      const loggedIn = await authModel.findOneAndUpdate({ email }, param, {
        new: true,
      });

      if (!loggedIn) {
        return middleware.sendResponse(
          res,
          Codes.BAD_REQUEST,
          "Not loggedIn",
          null,
        );
      }
      return middleware.sendResponse(res, Codes.SUCCESS, "Login successful", {
        token,
      });
    } catch (error) {
      console.log(error);
      return middleware.sendResponse(
        res,
        Codes.INTERNAL_ERROR,
        "Internal error",
        null,
      );
    }
  },

  async UpdateUser(req, res) {
    try {
      const { firstName, lastName, phone, userId } = req;
      if (!userId) {
        return middleware.sendResponse(
          res,
          Codes.NOT_FOUND,
          "User Id missing",
          null,
        );
      }

      const user = await authModel.findById(userId);
      if (!user) {
        return middleware.sendResponse(
          res,
          Codes.NOT_FOUND,
          "User not found",
          null,
        );
      }
      let param = {
        firstName: firstName || user.firstName,
        lastName: lastName || user.lastName,
        phone: phone || user.phone,
      };
      const updatedUser = await authModel.findByIdAndUpdate(userId, param, {
        new: true,
      });

      if (!updatedUser) {
        return middleware.sendResponse(
          res,
          Codes.BAD_REQUEST,
          "User not updated",
          null,
        );
      }
      return middleware.sendResponse(
        res,
        Codes.SUCCESS,
        "User updated",
        updatedUser,
      );
    } catch (error) {
      console.log(error);
      return middleware.sendResponse(
        res,
        Codes.INTERNAL_ERROR,
        "Internal error",
        null,
      );
    }
  },
};

export default authModule;
