import mongoose from "mongoose";

const bugsolutionSchema = new mongoose.Schema(
  {
    bugSolutionSubmittedId: {
      type: mongoose.Types.ObjectId,
      ref: "users",
    },
    bugId: {
      type: mongoose.Types.ObjectId,
      ref: "bugs",
    },
    descriptionOfFix: {
      type: String,
    },
    proof: {
      type: String,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);

const bugsolutionModel = mongoose.model("bugsolutions", bugsolutionSchema);
export default bugsolutionModel;
