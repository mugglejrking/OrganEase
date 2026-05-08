const messageModel = require("../models/messages");

class Message {
  async getMessagesByOrder(req, res) {
    let { orderId } = req.body;
    if (!orderId) {
      return res.json({ error: "Order ID is required" });
    }
    try {
      let messages = await messageModel
        .find({ orderId: orderId })
        .populate("sender", "name email userImage userRole")
        .sort({ createdAt: 1 });
      return res.json({ messages });
    } catch (err) {
      console.log(err);
      return res.json({ error: "Failed to fetch messages" });
    }
  }

  async postSendMessage(req, res) {
    let { orderId, sender, message } = req.body;
    if (!orderId || !sender || !message) {
      return res.json({ error: "All fields are required" });
    }
    try {
      let newMessage = new messageModel({
        orderId,
        sender,
        message,
        metadata: {
          ipAddress: req.ip,
          userAgent: req.headers["user-agent"],
        },
      });
      let save = await newMessage.save();
      if (save) {
        // Populate sender info for the response
        let populatedMessage = await messageModel
          .findById(save._id)
          .populate("sender", "name email userImage userRole");
        return res.json({ success: "Message sent", message: populatedMessage });
      }
    } catch (err) {
      console.log(err);
      return res.json({ error: "Failed to send message" });
    }
  }

  async markAsRead(req, res) {
    let { messageId } = req.body;
    try {
      await messageModel.findByIdAndUpdate(messageId, { isRead: true });
      return res.json({ success: "Marked as read" });
    } catch (err) {
      return res.json({ error: "Failed to update status" });
    }
  }
}

const messageController = new Message();
module.exports = messageController;
