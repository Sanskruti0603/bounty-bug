import middleware from "../../../../middleware/headerMiddleware.js";
import bugModel from "../../../../model/bugModel.js";
import bugsolutionModel from "../../../../model/bugsolutionModel.js";
import Codes from "../../../../config/statuscodes.js";
import userModel from "../../../../model/authModel.js";
const bugModule = {
  async CreateBug(req, res) {
    try {
      const { bugCreatorId, title, description, bountyAmount } = req;
      if (!bugCreatorId || !title || !description || !bountyAmount) {
        return middleware.sendResponse(
          res,
          Codes.BAD_REQUEST,
          "Required field not found",
          null,
        );
      }

      const bugCreator = await userModel.findById(bugCreatorId);
      if (!bugCreator) {
        return middleware.sendResponse(
          res,
          Codes.NOT_FOUND,
          "User not found",
          null,
        );
      }

      let param = {
        bugCreatorId: bugCreatorId,
        title: title,
        description,
        bountyAmount,
        status: "open",
      };

      let newBug = await bugModel.create(param);
      if (newBug) {
        return middleware.sendResponse(
          res,
          Codes.SUCCESS,
          "Bug is created",
          newBug,
        );
      }

      return middleware.sendResponse(res, Codes.ERROR, "Bug not created", null);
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

  async GetAllBugs(req, res) {
    try {
      let { page, limit } = req;
      if (!page || !limit) {
        page = 1;
        limit = 5;
      }

      const skip = (page - 1) * limit;

      const bugs = await bugModel.find({}).skip(skip).limit(limit);

      if (!bugs) {
        return middleware.sendResponse(
          res,
          Codes.NOT_FOUND,
          "Bugs not found",
          null,
        );
      }

      const totalBugs = await bugModel.find({}).countDocuments();
      const totalPages = Math.ceil(totalBugs / limit);

      let response = {
        bugs,
        totalBugs,
        totalPages,
        currentPage: page,
      };
      if (response) {
        return middleware.sendResponse(res, Codes.SUCCESS, "Bugs:", response);
      }
      return middleware.sendResponse(res, Codes.ERROR, "no bugs:(", null);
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

  async GetBugById(req, res) {
    try {
      const { bugId } = req;
      if (!bugId) {
        return middleware.sendResponse(
          res,
          Codes.NOT_FOUND,
          "Bug Id not found",
          null,
        );
      }

      const bug = await bugModel.findById(bugId).populate("bugCreatorId");
      if (!bug) {
        return middleware.sendResponse(
          res,
          Codes.NOT_FOUND,
          "Bug not found",
          null,
        );
      }

      return middleware.sendResponse(res, Codes.SUCCESS, "Bug Details", bug);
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
  async ApproveRejectSolution(req, res) {
    try {
      console.log(req);
      const { userId, solutionId, data } = req;

      const bugSolution = await bugsolutionModel
        .findById(solutionId)
        .populate("bugId");

      if (!bugSolution) {
        return res.status(404).json({ message: "Solution not found" });
      }

      if (!bugSolution.bugId.bugCreatorId.equals(userId)) {
        return res.status(403).json({ message: "Not authorized" });
      }

      if (bugSolution.bugId.status === "closed") {
        return res.status(400).json({ message: "Bug already closed" });
      }

      if (data === "approved") {
        bugSolution.status = "approved";
        await bugSolution.save();

        await bugModel.findByIdAndUpdate(bugSolution.bugId._id, {
          status: "closed",
          winner: bugSolution.bugSolutionSubmittedId,
          isRewarded: true,
        });

        await userModel.findByIdAndUpdate(bugSolution.bugSolutionSubmittedId, {
          $inc: { totalRewards: bugSolution.bugId.bountyAmount },
        });

        await bugsolutionModel.updateMany(
          {
            bugId: bugSolution.bugId._id,
            _id: { $ne: solutionId },
          },
          { status: "rejected" },
        );

        return middleware.sendResponse(res, Codes.SUCCESS, "Approved", null);
      }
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

  async GetMyBugs(req, res) {
    try {
      console.log(req);
      const { userId } = req;

      const bugs = await bugModel
        .find({ bugCreatorId: userId })
        .sort({ createdAt: -1 });

      console.log("bugs", bugs);

      return middleware.sendResponse(res, Codes.SUCCESS, "my bugs", bugs);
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

export default bugModule;
