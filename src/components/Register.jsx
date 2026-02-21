import React, { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MyContext from "../Mycontext";
import '../Register.css'

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [passwd, setPassword] = useState("");
  const nav = useNavigate();
  const { setUsers } = useContext(MyContext);

  function addUser(e) {
    e.preventDefault();
    const newUser = {
      username: name,
      email: email,
      password: passwd,
    };

    axios
      .post("http://localhost:4000/users", newUser)
      .then(() => {
        axios.get("http://localhost:4000/users").then((result) => {
          setUsers(result.data);
          setName("");
          setEmail("");
          setPassword("");
          nav("/login");
        });
      })
      .catch((err) => {
        alert("Failed to register the user");
      });
  }

  return (
  <div className="auth-container">
    <div className="auth-box">
      <h1>Register here</h1>
      <input
        type="text"
        placeholder="Enter the username"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Enter the email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Enter the password"
        value={passwd}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={addUser}>Register</button>
      <p onClick={() => nav("/login")}>Already registered? Login here</p>
    </div>
  </div>
);

};

export default Register;
