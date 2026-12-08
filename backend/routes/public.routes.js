const express=require("express")
const { register_controller, login_controller, token_verify_controller } = require("../controllers/auth.controller")

const publicRoute=express.Router()


publicRoute.post("/register",register_controller)

publicRoute.post("/login",login_controller)

publicRoute.get("/verify",token_verify_controller)

module.exports=publicRoute