import mongoose from "mongoose";

const tokenBlacklistSchema = mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "token is required to be added in token blacklist"],
    },
  },
  {
    timestamps: true,
  },
);

const tokenBlacklist = mongoose.model("token-blacklist", tokenBlacklistSchema);

export default tokenBlacklist;
