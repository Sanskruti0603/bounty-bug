import mongoose from "mongoose";

const bugSchema = new mongoose.Schema(
  {
    bugCreatorId: {
      type: mongoose.Types.ObjectId,
      ref: "users",
    },
    title: {
      type: String,
    },
    description: {
      type: String,
    },
    bountyAmount: {
      type: Number,
    },
    status: {
      type: String,
      enum: ["review", "closed", "open"],
      default: "open",
    },
    winner: {
      type: mongoose.Types.ObjectId,
      ref: "users",
      default: null,
    },
    isRewarded: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

const bugModel = mongoose.model("bugs", bugSchema);
export default bugModel;
