const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const donorSchema = new mongoose.Schema(
  {
    user: {
      type: ObjectId,
      ref: "users",
      required: true,
    },
    bloodGroup: {
      type: String,
      required: true,
    },
    organsToDonate: {
      type: Array,
      required: true,
    },
    medicalHistory: {
      type: String,
      default: "None",
    },
    address: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      default: "Registered",
    },
  },
  { timestamps: true }
);

const donorModel = mongoose.model("donors", donorSchema);
module.exports = donorModel;
