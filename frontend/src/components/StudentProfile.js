import React, { useState } from "react";
import api from "../api";

const StudentProfile = ({ student, setStudent }) => {
  const [profile, setProfile] = useState(student || {
    name: "",
    email: "",
    password: "",
    cgpa: "",
    department: "",
    skills: ""
  });
  const [message, setMessage] = useState("");

  if (!student) {
    return <div className="alert alert-warning">Please login to view profile.</div>;
  }

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api.put(`/students/${student.id}`, profile).then(() => {
      const updatedStudent = { ...profile, id: student.id };
      localStorage.setItem("student", JSON.stringify(updatedStudent));
      setStudent(updatedStudent);
      setMessage("Profile updated successfully");
    }).catch(() => {
      setMessage("Profile update failed");
    });
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-7">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="page-title">Student Profile</h3>
            {message && <div className="alert alert-info">{message}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input className="form-control" name="name" value={profile.name} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input className="form-control" type="email" name="email" value={profile.email} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input className="form-control" type="password" name="password" value={profile.password} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">CGPA</label>
                <input className="form-control" type="number" step="0.01" name="cgpa" value={profile.cgpa} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Department</label>
                <input className="form-control" name="department" value={profile.department} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Skills</label>
                <input className="form-control" name="skills" value={profile.skills} onChange={handleChange} />
              </div>
              <button className="btn btn-success" type="submit">Update Profile</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
