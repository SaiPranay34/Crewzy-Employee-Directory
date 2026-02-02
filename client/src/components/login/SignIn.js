import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Navigate } from 'react-router-dom'
import AuthContext from '../../context/AuthContext'

function SignIn() {

  let { register, handleSubmit } = useForm()

  
  const { login, error, loading, isLoggedIn } = useContext(AuthContext)
  const navigate = useNavigate()

  
  if (isLoggedIn) {
    return <Navigate to="/dashboard" />
  }

  
  const handleformsubmit = async ({ username, password }) => {
    const success = await login(username, password)

    if (success) {
      navigate("/dashboard")        
    }
    // if false → error is set in context, the alert below re-renders automatically
  }

  return (
     <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className='row w-100'>

        
        <div className='col-md-6 text-center'>
          <h2 className='fw-bold'>Welcome Manager</h2>
          <p className='lead'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni animi accusantium voluptatibus sunt? Nihil, unde?</p>
        </div>

        
        <div className='col-md-6'>
          <div className="card p-4 shadow" style={{ backgroundColor: "#a3c4c9" }}>
            <div className="card-body">

              
              {error && (
                <div className="alert alert-danger text-center" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit(handleformsubmit)}>

                
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    id="username"
                    placeholder="Username"
                    {...register('username')}
                    disabled={loading}
                  />
                </div>

                
                <div className="mb-3">
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    placeholder="Password"
                    {...register('password')}
                    disabled={loading}
                  />
                </div>

                
                <div>
                  <button className="btn btn-warning w-100" disabled={loading}>
                    {loading ? "Signing in..." : "Login"}
                  </button>
                </div>
              </form>

            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default SignIn