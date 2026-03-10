import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "1234") {
      dispatch({ type: "LOGIN" });
      navigate("/");
    } else {
      setError("Invalid credentials. Use admin / 1234");
    }
  };

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-logo">Blog<span>Craft</span></div>
        <p className="login-sub">Sign in to read, write & manage posts</p>

        <div className="login-hint">
          <i className="fas fa-key me-2"></i>
          Demo: <strong>admin</strong> / <strong>1234</strong>
        </div>

        {error && (
          <div style={{ background:"#fde8e4", color:"#c8472a", padding:"0.7rem 1rem", borderRadius:"3px", fontSize:"0.85rem", marginBottom:"1rem" }}>
            <i className="fas fa-exclamation-circle me-2"></i>{error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username</label>
            <input type="text" placeholder="Enter username" value={username}
              onChange={e => { setUsername(e.target.value); setError(""); }} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter password" value={password}
              onChange={e => { setPassword(e.target.value); setError(""); }} />
          </div>
          <button className="btn-submit" type="submit" style={{ width:"100%" }}>
            <i className="fas fa-sign-in-alt me-2"></i>Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;