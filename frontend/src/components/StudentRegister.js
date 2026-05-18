import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const StudentRegister = () => {
  const navigate = useNavigate();
  const [student, setStudent] = useState({
    name: "",
    email: "",
    password: "",
    cgpa: "",
    department: "",
    skills: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!student.name || !student.email || !student.password || !student.cgpa) {
      setMessage("Please fill all required fields");
      return;
    }

    api.post("/students", student).then(() => {
      alert("Student registered successfully");
      navigate("/login");
    }).catch(() => {
      setMessage("Registration failed");
    });
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-7">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="page-title">Student Registration</h3>
            {message && <div className="alert alert-warning">{message}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input className="form-control" name="name" value={student.name} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input className="form-control" type="email" name="email" value={student.email} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input className="form-control" type="password" name="password" value={student.password} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">CGPA</label>
                <input className="form-control" type="number" step="0.01" name="cgpa" value={student.cgpa} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Department</label>
                <input className="form-control" name="department" value={student.department} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Skills</label>
                <input className="form-control" name="skills" value={student.skills} onChange={handleChange} />
              </div>
              <button className="btn btn-success" type="submit">Register</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentRegister;
