import React, { useContext, useState } from "react";
import MyContext from "../Mycontext";
import { useNavigate } from "react-router-dom";
import '../Login.css'

const Login = () => {
  const [name, setName] = useState("");
  const [passwd, setPassword] = useState("");
  const { users } = useContext(MyContext);
  const navigate = useNavigate();

  function userAuth() {
    const matchedUser = users.find(
      (item) => item.username === name && item.password === passwd
    );

    if (matchedUser) {
      navigate("/home");
    } else {
      alert("Invalid credentials, please register");
    }
  }

  return (
  <div className="auth-container">
    <div className="auth-box">
      <h1>Welcome Back 👋</h1>
      <p className="subtitle">Login to continue</p>
      <input
        type="text"
        placeholder="Enter your username"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="password"
        placeholder="Enter your password"
        value={passwd}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={userAuth}>Login</button>
      <p className="switch-link" onClick={() => navigate("/")}>
        Don’t have an account? Register here
      </p>
    </div>
  </div>
);

};

export default Login;
