import React, { useState, useEffect, useContext } from 'react'
import { Navigate, Link, Outlet } from 'react-router-dom'
import axios from 'axios'
import AuthContext from '../../context/AuthContext'

const API_URL = "http://localhost:8000"

function Dashboard() {

  const [employees, setEmployees] = useState([])       
  const [search, setSearch] = useState("")       
  const [loading, setLoading] = useState(true)     

  
  const { isLoggedIn, logout } = useContext(AuthContext)

 
  const fetchEmployees = async (searchTerm) => {
    setLoading(true)
    try {
      const url = searchTerm
        ? `${API_URL}/employee?search=${searchTerm}`
        : `${API_URL}/employee`

      const response = await axios.get(url)
      setEmployees(response.data.employees)
    } catch (err) {
      console.error("Failed to fetch employees:", err)
      setEmployees([])
    }
    setLoading(false)
  }


  useEffect(() => {
    if (isLoggedIn) {
      fetchEmployees("")
    }
  }, [isLoggedIn])                                     // eslint-disable-line react-hooks/exhaustive-deps

 
  const handleSearch = (e) => {
    const term = e.target.value
    setSearch(term)
    fetchEmployees(term)
  }

 
  const handleLogout = () => {
    logout()
    window.location.href = "/login"
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" />
  }

 
  return (
    <div>

      
      <nav className="navbar navbar-expand-lg" style={{ backgroundColor: "#1a1a2e" }}>
        <div className="container-fluid">

          
          <span className="navbar-brand text-white fw-bold">HR Dashboard</span>

          
          <div className="d-flex align-items-center me-auto ms-4" style={{ width: "40%" }}>
            <input
              type="text"
              className="form-control"
              placeholder="Search by name or role..."
              value={search}
              onChange={handleSearch}
            />
          </div>

          
          <div className="d-flex gap-2">
            <Link to="addemployee" className="btn btn-warning">
              + Add Employee
            </Link>
            <button className="btn btn-outline-light" onClick={handleLogout}>
              Logout
            </button>
          </div>

        </div>
      </nav>

      
      <div className="container mt-4">

        {/* If the nested /addemployee route is active, Outlet renders it here */}
        <Outlet />

        <h4 className="mb-3">Employee List</h4>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-warning" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : employees.length === 0 ? (
          /* No results */
          <div className="alert alert-info text-center">
            No employees found{search ? ` matching "${search}"` : ""}.
          </div>
        ) : (
          /* Table */
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead style={{ backgroundColor: "#1a1a2e", color: "#fff" }}>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Date Joined</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id}>
                    <td>{emp.id}</td>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.role}</td>
                    <td>{emp.date_joined}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  )
}

export default Dashboard