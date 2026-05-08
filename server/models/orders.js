const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const orderSchema = new mongoose.Schema(
  {
    allProduct: [
      {
        id: { type: ObjectId, ref: "products" },
        quantitiy: Number,
      },
    ],
    user: {
      type: ObjectId,
      ref: "users",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    transactionId: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    phone: {
      type: Number,
      required: true,
    },
    medicalReport: {
      type: String,
      default: null,
    },
    recipientBloodGroup: {
      type: String,
      required: true,
    },
    recipientTissueType: {
      type: String,
      default: "Not Specified",
    },
    recipientHLA: {
      type: String,
      default: "Not Specified",
    },
    urgencyScore: {
      type: Number,
      default: 0, // MELD/PELD score
    },
    status: {
      type: String,
      default: "Not processed",
      enum: [
        "Not processed",
        "Under Scrutiny",
        "Request Accepted",
        "Expired",
        "Cancelled",
      ],
    },
  },
  { timestamps: true }
);

const orderModel = mongoose.model("orders", orderSchema);
module.exports = orderModel;
