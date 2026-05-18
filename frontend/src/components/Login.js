import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const Login = ({ setStudent, setAdmin }) => {
  const navigate = useNavigate();
  const [role, setRole] = useState("student");
  const [studentLogin, setStudentLogin] = useState({ email: "", password: "" });
  const [adminLogin, setAdminLogin] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");

  const handleStudentChange = (e) => {
    setStudentLogin({ ...studentLogin, [e.target.name]: e.target.value });
  };

  const handleAdminChange = (e) => {
    setAdminLogin({ ...adminLogin, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (role === "student") {
      if (!studentLogin.email || !studentLogin.password) {
        setMessage("Email and password are required");
        return;
      }

      api.post("/students/login", studentLogin).then((response) => {
        localStorage.setItem("student", JSON.stringify(response.data));
        localStorage.removeItem("admin");
        setStudent(response.data);
        setAdmin(null);
        navigate("/");
      }).catch(() => {
        setMessage("Invalid student email or password");
      });
    } else {
      if (!adminLogin.username || !adminLogin.password) {
        setMessage("Username and password are required");
        return;
      }

      api.post("/admins/login", adminLogin).then((response) => {
        localStorage.setItem("admin", JSON.stringify(response.data));
        localStorage.removeItem("student");
        setAdmin(response.data);
        setStudent(null);
        navigate("/");
      }).catch(() => {
        setMessage("Invalid admin username or password");
      });
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="page-title">Login</h3>
            {message && <div className="alert alert-danger">{message}</div>}

            <div className="mb-3">
              <label className="form-label">Login As</label>
              <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="student">Student</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <form onSubmit={handleSubmit}>
              {role === "student" ? (
                <>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input className="form-control" type="email" name="email" value={studentLogin.email} onChange={handleStudentChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input className="form-control" type="password" name="password" value={studentLogin.password} onChange={handleStudentChange} />
                  </div>
                </>
              ) : (
                <>
                  <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input className="form-control" name="username" value={adminLogin.username} onChange={handleAdminChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input className="form-control" type="password" name="password" value={adminLogin.password} onChange={handleAdminChange} />
                  </div>
                </>
              )}
              <button className="btn btn-primary" type="submit">Login</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;