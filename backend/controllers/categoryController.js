const categoryModel = require("../models/categoryModel");

 async function addCategoryController(req, res) {
  var {name,description,image}=req.body;
  const file = req.file;
 try {
  const category=new categoryModel({
    name
,description,
image:`${process.env.SERVER_URL}/${req.file.filename}`
  })
  await category.save();
  return res.status(201).json({sucess:true,data:category, message:"Category added successfully"})
 } catch (error) {
  return res.status(500).json({sucess:false,message:error.message ||"Error in adding category"
  })
  
 }

}
async function getAllCategoriesController(req,res){
  try {
    const allcategories=await categoryModel.find({});
    return res.status(200).json({sucess:true,data:allcategories, message:"All categories fetched successfully"  })
  } catch (error) {
    return res.status(500).json({sucess:false,message:error.message ||"Error in fetching categories"
    })
  } 
}
module.exports = { addCategoryController,getAllCategoriesController };