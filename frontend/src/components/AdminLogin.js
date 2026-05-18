import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const AdminLogin = ({ setAdmin }) => {
  const navigate = useNavigate();
  const [login, setLogin] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setLogin({ ...login, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!login.username || !login.password) {
      setMessage("Username and password are required");
      return;
    }

    api.post("/admins/login", login).then((response) => {
      localStorage.setItem("admin", JSON.stringify(response.data));
      setAdmin(response.data);
      navigate("/");
    }).catch(() => {
      setMessage("Invalid username or password");
    });
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="page-title">Admin Login</h3>
            {message && <div className="alert alert-danger">{message}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Username</label>
                <input className="form-control" name="username" value={login.username} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input className="form-control" type="password" name="password" value={login.password} onChange={handleChange} />
              </div>
              <button className="btn btn-primary" type="submit">Admin Login</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
