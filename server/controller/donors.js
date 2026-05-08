const donorModel = require("../models/donors");

class Donor {
  async registerDonor(req, res) {
    let { user, bloodGroup, organsToDonate, medicalHistory, address, phone } = req.body;
    if (!user || !bloodGroup || !organsToDonate || !address || !phone) {
      return res.json({ error: "All fields are required" });
    }
    try {
      let existingDonor = await donorModel.findOne({ user: user });
      if (existingDonor) {
        return res.json({ error: "You are already registered as a donor" });
      }
      let newDonor = new donorModel({
        user,
        bloodGroup,
        organsToDonate,
        medicalHistory,
        address,
        phone,
      });
      let save = await newDonor.save();
      if (save) {
        return res.json({ success: "Donor registered successfully" });
      }
    } catch (err) {
      console.log(err);
      return res.json({ error: "Internal server error" });
    }
  }

  async getDonorDetails(req, res) {
    let { uId } = req.body;
    if (!uId) {
      return res.json({ error: "User ID required" });
    }
    try {
      let donor = await donorModel.findOne({ user: uId }).populate("user", "name email");
      if (donor) {
        return res.json({ Donor: donor });
      } else {
        return res.json({ error: "Donor not found" });
      }
    } catch (err) {
      console.log(err);
      return res.json({ error: "Internal server error" });
    }
  }
}

const donorController = new Donor();
module.exports = donorController;
