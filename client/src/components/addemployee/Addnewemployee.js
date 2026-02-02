import React, { useState, useContext } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Navigate } from 'react-router-dom'
import axios from 'axios'
import AuthContext from '../../context/AuthContext'

const API_URL = "http://localhost:8000"

function Addnewemployee() {

  const { register, handleSubmit, reset } = useForm()

  const [success, setSuccess] = useState(null)     
  const [error, setError]     = useState(null)     
  const [loading, setLoading] = useState(false)    
  
  const { isLoggedIn, token } = useContext(AuthContext)
  const navigate = useNavigate()


  if (!isLoggedIn) {
    return <Navigate to="/login" />
  }


  const handleformsubmit = async ({ name, email, role, date_joined }) => {
    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      const response = await axios.post(`${API_URL}/employee`, {
        name,
        email,
        role,
        date_joined: date_joined || null    
      }, {
        headers: {
          Authorization: `Bearer ${token}`  
        }
      })

      // 201 — employee created successfully
      setSuccess(response.data.message)
      reset()                               

      // Navigate back to dashboard after 2 seconds so the user sees the success message
      setTimeout(() => navigate("/dashboard"), 2000)

    } catch (err) {
      
      const message = err.response
        ? err.response.data.message
        : "Server error. Please try again."

      setError(message)
    }

    setLoading(false)
  }

  
  return (
    <div className="card shadow mb-4" style={{ backgroundColor: "#f0f8f8" }}>
      <div className="card-body p-4">

        
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0 fw-bold">Add New Employee</h5>
          <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate("/dashboard")}>
            ← Back
          </button>
        </div>

        
        {success && (
          <div className="alert alert-success text-center" role="alert">
            {success} — Returning to dashboard...
          </div>
        )}

        
        {error && (
          <div className="alert alert-danger text-center" role="alert">
            {error}
          </div>
        )}

        
        <form onSubmit={handleSubmit(handleformsubmit)}>
          <div className="row">

            
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Full name"
                {...register('name', { required: true })}
                disabled={loading}
              />
            </div>

            
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Email address"
                {...register('email', { required: true })}
                disabled={loading}
              />
            </div>

            
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Role</label>
              <input
                type="text"
                className="form-control"
                placeholder="Job title"
                {...register('role', { required: true })}
                disabled={loading}
              />
            </div>

            
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Date Joined</label>
              <input
                type="date"
                className="form-control"
                {...register('date_joined')}
                disabled={loading}
              />
              <small className="text-muted">Optional — defaults to today if left empty</small>
            </div>

          </div>

          {/* Submit button */}
          <button className="btn btn-warning w-100 mt-2" disabled={loading}>
            {loading ? "Adding..." : "Add Employee"}
          </button>
        </form>

      </div>
    </div>
  )
}

export default Addnewemployee