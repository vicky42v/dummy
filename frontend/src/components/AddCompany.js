import React, { useState } from "react";
import api from "../api";

const AddCompany = () => {
  const [company, setCompany] = useState({
    name: "",
    location: "",
    jobRole: "",
    packageAmount: "",
    requiredCgpa: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setCompany({ ...company, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!company.name || !company.jobRole || !company.requiredCgpa) {
      setMessage("Company name, job role and minimum CGPA are required");
      return;
    }

    api.post("/companies", company).then(() => {
      setMessage("Company added successfully");
      setCompany({ name: "", location: "", jobRole: "", packageAmount: "", requiredCgpa: "" });
    }).catch(() => {
      setMessage("Company add failed");
    });
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-7">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="page-title">Add Company</h3>
            {message && <div className="alert alert-info">{message}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Company Name</label>
                <input className="form-control" name="name" value={company.name} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Location</label>
                <input className="form-control" name="location" value={company.location} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Job Role</label>
                <input className="form-control" name="jobRole" value={company.jobRole} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Package</label>
                <input className="form-control" type="number" step="0.01" name="packageAmount" value={company.packageAmount} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Minimum CGPA</label>
                <input className="form-control" type="number" step="0.01" name="requiredCgpa" value={company.requiredCgpa} onChange={handleChange} />
              </div>
              <button className="btn btn-success" type="submit">Add Company</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCompany;
