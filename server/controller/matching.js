const productModel = require("../models/products");
const orderModel = require("../models/orders");

class Matching {
  /**
   * Finds compatible recipients for a specific organ
   */
  async getCompatibleRecipients(req, res) {
    let { pId } = req.body;
    try {
      const product = await productModel.findById(pId);
      if (!product) {
        return res.json({ error: "Organ not found" });
      }

      // Basic matching logic: Blood Group and status
      // In a real scenario, this would be much more complex (HLA matching, etc.)
      const compatibleOrders = await orderModel
        .find({
          recipientBloodGroup: product.pBloodGroup,
          status: { $in: ["Not processed", "Under Scrutiny"] },
        })
        .populate("user", "name email")
        .sort({ urgencyScore: -1, createdAt: 1 }); // Priority to higher urgency and older requests

      return res.json({ recipients: compatibleOrders });
    } catch (err) {
      console.log(err);
      return res.json({ error: "Internal server error" });
    }
  }

  /**
   * Finds compatible organs for a specific recipient/order
   */
  async getCompatibleOrgans(req, res) {
    let { oId } = req.body;
    try {
      const order = await orderModel.findById(oId);
      if (!order) {
        return res.json({ error: "Order not found" });
      }

      const compatibleOrgans = await productModel.find({
        pBloodGroup: order.recipientBloodGroup,
        pStatus: "Active",
        pQuantity: { $gt: 0 },
      });

      return res.json({ organs: compatibleOrgans });
    } catch (err) {
      console.log(err);
      return res.json({ error: "Internal server error" });
    }
  }

  /**
   * Advanced Matching: Returns a ranked list of all matches in the system
   */
  async getGlobalMatches(req, res) {
    try {
      const activeOrgans = await productModel.find({ pStatus: "Active", pQuantity: { $gt: 0 } });
      const pendingOrders = await orderModel.find({ status: { $in: ["Not processed", "Under Scrutiny"] } }).populate("user", "name email");

      const matches = [];

      activeOrgans.forEach(organ => {
        pendingOrders.forEach(order => {
          if (organ.pBloodGroup === order.recipientBloodGroup) {
            // Calculate a match score (simplified)
            let score = 0;
            if (organ.pBloodGroup === order.recipientBloodGroup) score += 50;
            if (organ.pTissueType === order.recipientTissueType && organ.pTissueType !== "Not Specified") score += 30;
            if (organ.pHLA === order.recipientHLA && organ.pHLA !== "Not Specified") score += 20;
            
            // Add urgency weight
            score += (order.urgencyScore || 0);

            matches.push({
              organ: { id: organ._id, name: organ.pName, hospital: organ.pHospitalName },
              recipient: { id: order._id, name: order.user.name, email: order.user.email, urgency: order.urgencyScore },
              matchScore: score
            });
          }
        });
      });

      // Sort by match score
      matches.sort((a, b) => b.matchScore - a.matchScore);

      return res.json({ matches });
    } catch (err) {
      console.log(err);
      return res.json({ error: "Internal server error" });
    }
  }
}

const matchingController = new Matching();
module.exports = matchingController;
