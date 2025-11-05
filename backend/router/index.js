const express=require('express')
const router=express.Router()
// localhost:4000/api/v1
const api=require('./api')
const categoryRouter = require("./api/category");
router.use("/api/v1", api)
router.use("/api/v1", categoryRouter);

module.exports=router
