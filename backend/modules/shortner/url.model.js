const { required } = require("joi");
const mongoose = require("mongoose");

const urlSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.ObjectId,
      ref: "user",
      required: false,
    },
    shortId: {
      type: String,
      required: true,
      unique: true,
    },

    originalUrl: {
      type: String,
      required: true,
    },

    customAlias: {
      type: String,
      required: false,
      unique: true,
      sparse: true,
    },
    clicks: {
      type: Number,
      default: 0,
    },

    clicsStat: [
      {
        ip: String,
        userAgent: String,
        timestamps: { type: Date, default: Date.now },
        location: String,
      },
    ],
    password: {
      type: String,
      required: false,
    },
    expiresAt: {
      type: Date,
      default: null,
      required: false,
    },

    createdAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    ip: { type: String, required: false },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timeStamps: true }
);

const URL = mongoose.model("URL", urlSchema);
module.exports = URL;
