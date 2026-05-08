const express = require("express");
const router = express.Router();
const messageController = require("../controller/messages");
const { loginCheck } = require("../middleware/auth");

router.post("/get-messages", loginCheck, messageController.getMessagesByOrder);
router.post("/send-message", loginCheck, messageController.postSendMessage);
router.post("/mark-read", loginCheck, messageController.markAsRead);

module.exports = router;
