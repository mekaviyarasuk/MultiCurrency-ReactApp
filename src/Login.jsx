import React, { useState } from 'react';
import './css/bootstrap.min.css';
import './customcss/login.css'; 
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginStatus, setLoginStatus] = useState('');
const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });
      if (response.ok) {
        const result = await response.json();
          console.log(result);
        if (result.success) {

          setLoginStatus('Login successful!');
          navigate('/dashboard');
         
        } else {
          setLoginStatus('Invalid username or password');
        }
      } else {
        setLoginStatus('Server error');
      }
    } catch (error) {
      setLoginStatus('Network error');
    }
  };

  return (
    <div className="login-container">
    <div className="card shadow">
      <div className="card-body">
        <h3 className="card-title text-center mb-4 login-text-color">User Login</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="leftAlignment login-text-color">Username</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="leftAlignment login-text-color">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">Login</button>
        </form>
        {loginStatus && (
          <div className="alert alert-danger mt-3" role="alert">
            {loginStatus}
          </div>
        )}
      </div>
    </div>
    </div>
  );
}

export default Login;