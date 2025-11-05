const express=require('express');
const { addCategoryController,getAllCategoriesController } = require('../../controllers/categoryController');
const router=express.Router();
const multer = require('multer');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads')
  },
  filename: function (req, file, cb) {
const extensionName = file.originalname.split('/')
console.log(extensionName)
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix+'.'+extensionName[extensionName.length-1])
  }
})


const upload = multer({ storage: storage });

router.post('/addcategory',upload.single('image'), addCategoryController)
router.get("/getAllCategories",getAllCategoriesController

)
module.exports=router