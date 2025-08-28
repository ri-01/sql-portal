import { useState } from "react";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
    
    setIsLoading(true);
    setError("");
    
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      // Here you would typically handle the actual login logic
      console.log("Logging in with:", email, password);
    }, 1500);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo">SQL<span>Freak</span></div>
          <h1>Database Login</h1>
          <p>Access your SQL database management system</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@database.com"
            />
            <div className="url-hint">www.login.com</div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
            <div className="url-hint">
              <a href="https://www.login.com/contact/">Forgot password?</a>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button 
            type="submit" 
            className={`login-btn ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? 'Authenticating...' : 'Connect to Database'}
          </button>
        </form>

        <div className="login-footer">
          <div className="connection-status">
            <div className="status-indicator"></div>
            <span>Database Connection: Active</span>
          </div>
          
          <div className="sql-timers">
            <div className="timer">Session: 0:30:00:00</div>
            <div className="timer">Timeout: 0:30:30:00</div>
          </div>
        </div>
      </div>

      <div className="sql-preview">
        <div className="query-animation">
          <div className="query-line">SELECT * FROM users</div>
          <div className="query-line">
            WHERE email = '{email || "example@db.com"}'
          </div>
          <div className="query-line">
            AND password = '{password ? password.replace(/./g, "•") : "••••••••"}'
          </div>
        </div>
        
        <div className="tables-preview">
          <div className="table users">
            <div className="table-header">Users</div>
            <div className="table-content">
              <div className="row"></div>
              <div className="row"></div>
              <div className="row"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
