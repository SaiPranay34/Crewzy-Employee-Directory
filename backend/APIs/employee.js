const express = require("express")
const Empapp = express.Router()
require("dotenv").config()                                  
const expressasynhander = require("express-async-handler")
const jsonwebtoken = require("jsonwebtoken")
const { pool } = require("../server")

Empapp.get('/test',(req,res)=>{
    res.send({message:"this is from Empapp"})
})



const verifyToken = (req, res, next) => {

    const authHeader = req.headers.authorization || req.headers.Authorization

    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).send({ message: "No token provided or invalid format" })
    }

    const token = authHeader.split(" ")[1]          

    try {
        const decoded = jsonwebtoken.verify(token, process.env.JWT_SECRET)
        req.user = decoded                         
        next()                                      
    } catch (err) {
        return res.status(401).send({ message: "Invalid or expired token" })
    }
}



Empapp.get("/", expressasynhander(async (req, res) => {

    const { search } = req.query                    

    let employees

    if (search) {
        const query = `
            SELECT * FROM employees
            WHERE name ILIKE $1 OR role ILIKE $1
            ORDER BY id ASC
        `
        const result = await pool.query(query, [`%${search}%`])
        employees = result.rows
    } else {
        // No search param — return every employee
        const result = await pool.query("SELECT * FROM employees ORDER BY id ASC")
        employees = result.rows
    }

    res.status(200).send({ employees })
}))



Empapp.post("/", verifyToken, expressasynhander(async (req, res) => {

    const { name, email, role, date_joined } = req.body

    
    if (!name || !email || !role) {
        return res.status(400).send({ message: "name, email, and role are required" })
    }

    
    try {
        const query = `
            INSERT INTO employees (name, email, role, date_joined)
            VALUES ($1, $2, $3, $4)
            RETURNING *
        `
        
        const result = await pool.query(query, [name, email, role, date_joined || null])

        res.status(201).send({
            message: "Employee added successfully",
            employee: result.rows[0]            
        })

    } catch (err) {
        // PostgreSQL unique-violation error code = 23505
        if (err.code === "23505") {
            return res.status(409).send({ message: "An employee with this email already exists" })
        }
        
        throw err
    }
}))


module.exports = Empapp;