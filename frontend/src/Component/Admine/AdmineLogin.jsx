import axios from "axios";
import { useState } from "react"
import { useNavigate } from "react-router-dom";
import "./AdmineLogin.css";

function AdmineLogin() {

  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("")
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")

  const navigate = useNavigate();

  const loginVerify = async (e) => {
    e.preventDefault()
    try {
      const responce = await axios.post("http://localhost:5000/api/adminelogin", {
        email, password
      });

      setMessage(responce.data.message);

      setTimeout(() => {
        navigate("/dashboard")
        setMessage("");

      }, 3000);

    } catch (error) {
      setError(error.response?.data?.message);

    }

  }

  return (
    <main className="admin-login-page">
      <section className="admin-login-panel">
        <p className="admin-login-eyebrow">STORE MANAGEMENT</p>
        <h1>Admin sign in</h1>
        <p className="admin-login-description">Sign in to manage your product catalog.</p>
        {error && <p className="admin-login-message admin-login-error" role="alert">{error}</p>}
        {message && <p className="admin-login-message admin-login-success" role="status">{message}</p>}
        <form className="admin-login-form" onSubmit={loginVerify}>
          <label htmlFor="admin-email">Email address</label>
          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            placeholder="admin@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            required
          />
          <button type="submit">Sign in</button>
        </form>
      </section>
    </main>
  )
}

export default AdmineLogin;
