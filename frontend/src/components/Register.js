import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const Register = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("student");
  const [student, setStudent] = useState({
    name: "",
    email: "",
    password: "",
    cgpa: "",
    department: "",
    skills: ""
  });
  const [admin, setAdmin] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");

  const handleStudentChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleAdminChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (role === "student") {
      if (!student.name || !student.email || !student.password || !student.cgpa) {
        setMessage("Please fill all required student fields");
        return;
      }

      api.post("/students", student).then(() => {
        alert("Student registered successfully");
        navigate("/login");
      }).catch(() => {
        setMessage("Student registration failed");
      });
    } else {
      if (!admin.username || !admin.password) {
        setMessage("Username and password are required");
        return;
      }

      api.post("/admins", admin).then(() => {
        alert("Admin added successfully");
        navigate("/login");
      }).catch(() => {
        setMessage("Admin registration failed");
      });
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-7">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="page-title">Register</h3>
            {message && <div className="alert alert-warning">{message}</div>}

            <div className="mb-3">
              <label className="form-label">Register As</label>
              <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="student">Student</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <form onSubmit={handleSubmit}>
              {role === "student" ? (
                <>
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input className="form-control" name="name" value={student.name} onChange={handleStudentChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input className="form-control" type="email" name="email" value={student.email} onChange={handleStudentChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input className="form-control" type="password" name="password" value={student.password} onChange={handleStudentChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">CGPA</label>
                    <input className="form-control" type="number" step="0.01" name="cgpa" value={student.cgpa} onChange={handleStudentChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Department</label>
                    <input className="form-control" name="department" value={student.department} onChange={handleStudentChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Skills</label>
                    <input className="form-control" name="skills" value={student.skills} onChange={handleStudentChange} />
                  </div>
                </>
              ) : (
                <>
                  <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input className="form-control" name="username" value={admin.username} onChange={handleAdminChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input className="form-control" type="password" name="password" value={admin.password} onChange={handleAdminChange} />
                  </div>
                </>
              )}
              <button className="btn btn-success" type="submit">Register</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;