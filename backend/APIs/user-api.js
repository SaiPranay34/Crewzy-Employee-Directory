const express = require("express")
const Userapp = express.Router()
const expressasynhander = require("express-async-handler")
const jsonwebtoken = require("jsonwebtoken")
require("dotenv").config()                          


const ADMIN_USER = {
    username: "admin",
    password: "admin123"
}


Userapp.get("/test",(req,res)=>{
    res.send({message:"the route is working"})
})



Userapp.post("/login", expressasynhander((req, res) => {

    const { username, password } = req.body

    // Validate that both fields were sent 
    if (!username || !password) {
        return res.status(400).send({ message: "Username and password are required" })
    }

    // Check credentials against the hardcoded admin user
    if (username !== ADMIN_USER.username || password !== ADMIN_USER.password) {
        return res.status(401).send({ message: "Invalid username or password" })
    }

    // --- 3. Credentials valid — sign a JWT and send it back --------------
    const token = jsonwebtoken.sign(
        { username: ADMIN_USER.username },   
        process.env.JWT_SECRET,             
        { expiresIn: "1h" }                 
    )

    res.status(200).send({
        message: "Login successful",
        token: token
    })
}))


module.exports = Userapp;