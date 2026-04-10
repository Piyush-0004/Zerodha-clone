import React, { useState } from 'react';

function SignUp() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));

  const API_BASE = process.env.REACT_APP_API_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? 'login' : 'signup';

    try {
      const res = await fetch(`${API_BASE}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (res.ok && isLogin) {
        localStorage.setItem('token', data.token);
        setLoggedIn(true);
      } else if (res.ok) {
        alert('Signup successful! Please login.');
        setIsLogin(true);
      } else {
        alert(data.error || 'Something went wrong');
      }
    } catch (err) {
      console.error(err);
      alert('Network error');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setLoggedIn(false);
  };

  /*const handleDashboardRedirect = () => {
    const token = localStorage.getItem('token');    //new
    window.location.href = 'http://localhost:3001?token=${token}'; // replace with your dashboard URL
  };*/

  const handleDashboardRedirect = () => {
    const token = localStorage.getItem('token');
    window.location.href = `https://zerodha-dashboard-ph0n.onrender.com?token=${token}`;
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      
      <div className="card shadow p-4" style={{ width: "100%", maxWidth: "400px", borderRadius: "12px" }}>
        
        <h3 className="text-center mb-4">
          {isLogin ? 'Login to your account' : 'Create your account'}
        </h3>

        {!loggedIn ? (
          <>
            <form onSubmit={handleSubmit}>
              
              <div className="mb-3">
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                  className="form-control"
                />
              </div>

              <div className="mb-3">
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="form-control"
                />
              </div>

              <button type="submit" className="btn btn-primary w-100">
                {isLogin ? 'Login' : 'Signup'}
              </button>

            </form>

            <p className="text-center mt-3">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}{" "}
              <span 
                onClick={() => setIsLogin(!isLogin)} 
                style={{ color: "#0d6efd", cursor: "pointer" }}
              >
                {isLogin ? 'Signup' : 'Login'}
              </span>
            </p>
          </>
        ) : (
          <div className="text-center">
            <p className="mb-3">✅ You are logged in!</p>

            <button 
              onClick={handleDashboardRedirect} 
              className="btn btn-success w-100 mb-2"
            >
              Go to Dashboard
            </button>

            <button 
              onClick={handleLogout} 
              className="btn btn-danger w-100"
            >
              Logout
            </button>
          </div>
        )}

      </div>

    </div>
  );
}

export default SignUp;