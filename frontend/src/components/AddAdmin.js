import React, { useState } from "react";
import api from "../api";

const AddAdmin = () => {
  const [admin, setAdmin] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!admin.username || !admin.password) {
      setMessage("Username and password are required");
      return;
    }

    api.post("/admins", admin).then(() => {
      setMessage("Admin added successfully");
      setAdmin({ username: "", password: "" });
    }).catch(() => {
      setMessage("Admin add failed");
    });
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="page-title">Add Admin</h3>
            {message && <div className="alert alert-info">{message}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Username</label>
                <input className="form-control" name="username" value={admin.username} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input className="form-control" type="password" name="password" value={admin.password} onChange={handleChange} />
              </div>
              <button className="btn btn-success" type="submit">Add Admin</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddAdmin;
