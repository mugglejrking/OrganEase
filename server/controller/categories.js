const { toTitleCase } = require("../config/function");
const categoryModel = require("../models/categories");
const fs = require("fs");
const path = require("path");

class Category {
  async getAllCategory(req, res) {
    try {
      let Categories = await categoryModel.find({}).sort({ _id: -1 });
      if (Categories) {
        return res.json({ Categories });
      }
    } catch (err) {
      console.log(err);
    }
  }

  async postAddCategory(req, res) {
    let { cName, cDescription, cStatus } = req.body;
    let cImage = req.file ? req.file.filename : null;
    const filePath = cImage ? path.join(__dirname, `../../public/uploads/categories/${cImage}`) : null;

    if (!cName || !cDescription || !cStatus || !cImage) {
      if (filePath && fs.existsSync(filePath)) {
        fs.unlink(filePath, (err) => {
          if (err) {
            console.log(err);
          }
        });
      }
      return res.json({ error: "All filled must be required" });
    } else {
      cName = toTitleCase(cName);
      try {
        let checkCategoryExists = await categoryModel.findOne({ cName: cName });
        if (checkCategoryExists) {
          if (filePath && fs.existsSync(filePath)) {
            fs.unlink(filePath, (err) => {
              if (err) {
                console.log(err);
              }
            });
          }
          return res.json({ error: "Category already exists" });
        } else {
          let newCategory = new categoryModel({
            cName,
            cDescription,
            cStatus,
            cImage,
          });
          let save = await newCategory.save();
          if (save) {
            return res.json({ success: "Category created successfully" });
          }
        }
      } catch (err) {
        console.log(err);
        return res.json({ error: "Failed to create category" });
      }
    }
  }

  async postEditCategory(req, res) {
    let { cId, cDescription, cStatus } = req.body;
    if (!cId || !cDescription || !cStatus) {
      return res.json({ error: "All filled must be required" });
    }
    try {
      let editCategory = await categoryModel.findByIdAndUpdate(cId, {
        cDescription,
        cStatus,
        updatedAt: Date.now(),
      });
      if (editCategory) {
        return res.json({ success: "Category edit successfully" });
      }
    } catch (err) {
      console.log(err);
      return res.json({ error: "Failed to edit category" });
    }
  }

  async getDeleteCategory(req, res) {
    let { cId } = req.body;
    if (!cId) {
      return res.json({ error: "All filled must be required" });
    } else {
      try {
        let deletedCategoryFile = await categoryModel.findById(cId);
        if (!deletedCategoryFile) {
          return res.json({ error: "Category not found" });
        }
        const filePath = path.join(__dirname, `../../public/uploads/categories/${deletedCategoryFile.cImage}`);

        let deleteCategory = await categoryModel.findByIdAndDelete(cId);
        if (deleteCategory) {
          // Delete Image from uploads -> categories folder 
          if (fs.existsSync(filePath)) {
            fs.unlink(filePath, (err) => {
              if (err) {
                console.log(err);
              }
            });
          }
          return res.json({ success: "Category deleted successfully" });
        }
      } catch (err) {
        console.log(err);
        return res.json({ error: "Failed to delete category" });
      }
    }
  }
}

const categoryController = new Category();
module.exports = categoryController;
