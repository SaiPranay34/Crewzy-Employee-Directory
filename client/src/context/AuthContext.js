import React, { createContext, useState, useEffect } from "react"
import axios from "axios"


const AuthContext = createContext()


const API_URL = "http://localhost:8000"


export function AuthProvider({ children }) {

    const [token, setToken] = useState(null)    
    const [isLoggedIn, setIsLoggedIn] = useState(false)   
    const [error, setError] = useState(null)    
    const [loading, setLoading] = useState(false)   

    
    useEffect(() => {
        const savedToken = sessionStorage.getItem("token")
        if (savedToken) {
            setToken(savedToken)
            setIsLoggedIn(true)
        }
    }, [])

   
    const login = async (username, password) => {
        setLoading(true)
        setError(null)

        try {
            const response = await axios.post(`${API_URL}/user-api/login`, {
                username,
                password
            })

           
            setToken(response.data.token)
            setIsLoggedIn(true)
            sessionStorage.setItem("token", response.data.token)

            setLoading(false)
            return true

        } catch (err) {
           
            const message = err.response
                ? err.response.data.message
                : "Server error. Please try again."

            setError(message)
            setLoading(false)
            return false
        }
    }


    const logout = () => {
        setToken(null)
        setIsLoggedIn(false)
        setError(null)
        sessionStorage.removeItem("token")
    }

    // --------------------------------------------------------
    return (
        <AuthContext.Provider value={{ token, isLoggedIn, error, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext