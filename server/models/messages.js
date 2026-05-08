const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const messageSchema = new mongoose.Schema(
  {
    orderId: {
      type: ObjectId,
      ref: "orders",
      required: true,
    },
    sender: {
      type: ObjectId,
      ref: "users",
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    // Audit logs for compliance
    metadata: {
      ipAddress: String,
      userAgent: String,
    },
  },
  { timestamps: true }
);

const messageModel = mongoose.model("messages", messageSchema);
module.exports = messageModel;
