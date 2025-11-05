const express=require('express')
const { signupController,loginController,otpController } = require('../../controllers/authControllers')
const router=express.Router()
// localhost:4000/api/v1/auth/signup

// signup
router.post('/signup',signupController)
// login
router.post('/login', loginController)
// otp verification
// localhost:4000/api/v1/auth/verify-otp
router.post('/verify-otp',otpController)

module.exports=router
