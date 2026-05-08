const express = require("express");
const router = express.Router();
const donorController = require("../controller/donors");
const { loginCheck } = require("../middleware/auth");

router.post("/register-donor", loginCheck, donorController.registerDonor);
router.post("/donor-details", loginCheck, donorController.getDonorDetails);

module.exports = router;
