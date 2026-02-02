import React from 'react'
import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <nav className="navbar navbar-expand-lg" style={{ backgroundColor: "#1a1a2e" }}>
      <div className="container-fluid">
        <span className="navbar-brand text-white fw-bold">HR Portal</span>
        <NavLink to="/login" className="btn btn-warning ms-auto">
          Login
        </NavLink>
      </div>
    </nav>
  )
}

export default Header