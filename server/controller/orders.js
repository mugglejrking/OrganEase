const orderModel = require("../models/orders");
const { sendEmail } = require("../config/email");
const userModel = require("../models/users");

class Order {
  async getAllOrders(req, res) {
    try {
      let Orders = await orderModel
        .find({})
        .populate("allProduct.id", "pName pImages pPrice")
        .populate("user", "name email")
        .sort({ _id: -1 });
      if (Orders) {
        return res.json({ Orders });
      }
    } catch (err) {
      console.log(err);
    }
  }

  async getOrderByUser(req, res) {
    let { uId } = req.body;
    if (!uId) {
      return res.json({ message: "All filled must be required" });
    } else {
      try {
        let Order = await orderModel
          .find({ user: uId })
          .populate("allProduct.id", "pName pImages pPrice")
          .populate("user", "name email")
          .sort({ _id: -1 });
        if (Order) {
          return res.json({ Order });
        }
      } catch (err) {
        console.log(err);
      }
    }
  }

  async postCreateOrder(req, res) {
    let {
      allProduct,
      user,
      amount,
      transactionId,
      address,
      phone,
      recipientBloodGroup,
      recipientTissueType,
      recipientHLA,
      urgencyScore,
    } = req.body;
    let medicalReport = req.file ? req.file.filename : null;

    if (
      !allProduct ||
      !user ||
      !amount ||
      !transactionId ||
      !address ||
      !phone ||
      !recipientBloodGroup
    ) {
      return res.json({ message: "All filled must be required" });
    } else {
      try {
        // If data is coming from FormData, allProduct might be a string
        if (typeof allProduct === "string") {
          allProduct = JSON.parse(allProduct);
        }

        let newOrder = new orderModel({
          allProduct,
          user,
          amount,
          transactionId,
          address,
          phone,
          medicalReport,
          recipientBloodGroup,
          recipientTissueType,
          recipientHLA,
          urgencyScore,
        });
        let save = await newOrder.save();
        if (save) {
          // Send notification to user
          const userData = await userModel.findById(user);
          if (userData && userData.email) {
            await sendEmail(
              userData.email,
              "Organ Request Received - OrganEase",
              `<h1>Request Confirmation</h1>
               <p>Dear ${userData.name},</p>
               <p>Your request for an organ (ID: ${transactionId}) has been received and is currently <strong>Under Scrutiny</strong>.</p>
               <p>We will notify you once there is an update.</p>
               <p>Best regards,<br/>OrganEase Team</p>`
            );
          }
          return res.json({ success: "Order created successfully" });
        }
      } catch (err) {
        console.log(err);
        return res.json({ error: err });
      }
    }
  }

  async postUpdateOrder(req, res) {
    let { oId, status } = req.body;
    if (!oId || !status) {
      return res.json({ message: "All filled must be required" });
    } else {
      try {
        let currentOrder = await orderModel.findByIdAndUpdate(oId, {
          status: status,
          updatedAt: Date.now(),
        }).populate("user", "name email");

        if (currentOrder) {
          // Send status update notification
          if (currentOrder.user && currentOrder.user.email) {
            await sendEmail(
              currentOrder.user.email,
              `Update on your Organ Request - ${status}`,
              `<h1>Request Status Updated</h1>
               <p>Dear ${currentOrder.user.name},</p>
               <p>The status of your organ request (ID: ${currentOrder.transactionId}) has been updated to: <strong>${status}</strong>.</p>
               <p>Please log in to your account for more details.</p>
               <p>Best regards,<br/>OrganEase Team</p>`
            );
          }
          return res.json({ success: "Order updated successfully" });
        }
      } catch (err) {
        console.log(err);
        return res.json({ error: "Failed to update order" });
      }
    }
  }

  async postDeleteOrder(req, res) {
    let { oId } = req.body;
    if (!oId) {
      return res.json({ error: "All filled must be required" });
    } else {
      try {
        let deleteOrder = await orderModel.findByIdAndDelete(oId);
        if (deleteOrder) {
          return res.json({ success: "Order deleted successfully" });
        }
      } catch (error) {
        console.log(error);
      }
    }
  }
}

const ordersController = new Order();
module.exports = ordersController;
