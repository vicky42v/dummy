import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const StudentLogin = ({ setStudent }) => {
  const navigate = useNavigate();
  const [login, setLogin] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setLogin({ ...login, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!login.email || !login.password) {
      setMessage("Email and password are required");
      return;
    }

    api.post("/students/login", login).then((response) => {
      localStorage.setItem("student", JSON.stringify(response.data));
      setStudent(response.data);
      navigate("/");
    }).catch(() => {
      setMessage("Invalid email or password");
    });
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="page-title">Student Login</h3>
            {message && <div className="alert alert-danger">{message}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input className="form-control" type="email" name="email" value={login.email} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input className="form-control" type="password" name="password" value={login.password} onChange={handleChange} />
              </div>
              <button className="btn btn-primary" type="submit">Login</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentLogin;
