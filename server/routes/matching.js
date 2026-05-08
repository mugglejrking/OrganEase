const express = require("express");
const router = express.Router();
const matchingController = require("../controller/matching");

router.post("/compatible-recipients", matchingController.getCompatibleRecipients);
router.post("/compatible-organs", matchingController.getCompatibleOrgans);
router.get("/global-matches", matchingController.getGlobalMatches);

module.exports = router;
