import "../styles/auth.form.scss";
import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { useState } from "react";
import { useNavigate } from "react-router";
const Login = () => {
  const { loading, handleLogin, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);
  const [data, setData] = useState(null);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const loginData = await handleLogin({ email, password });
    console.log("data of handleLogin", data);
    console.log(user);
    if (user) {
      navigate("/");
    }
    if (!data.success) {
      setData(loginData);
    }
  };

  if (loading) {
    return (
      <main>
        <h1>loading.....</h1>
      </main>
    );
  }
  return (
    <main>
      <div className="form-container">
        <h1> Login</h1>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              id="email"
              name="email"
              placeholder="Enter email address"
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password </label>
            <input
              type="text"
              id="password"
              name="password"
              placeholder="Enter password..."
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            />
          </div>

          <button className="button primary-button">Login</button>
        </form>

        <p>
          Do not have an account? <Link to={"/register"}>Register</Link>
        </p>
      </div>
    </main>
  );
};

export default Login;
