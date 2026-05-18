import React, { useEffect, useState } from "react";
import api from "../api";

const AddPlacementDrive = () => {
  const [companies, setCompanies] = useState([]);
  const [drive, setDrive] = useState({
    companyId: "",
    driveDate: "",
    jobRole: "",
    requiredCgpa: "",
    description: ""
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/companies").then((response) => {
      setCompanies(response.data);
    });
  }, []);

  const handleChange = (e) => {
    setDrive({ ...drive, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!drive.companyId || !drive.driveDate || !drive.jobRole || !drive.requiredCgpa) {
      setMessage("Company, date, job role and required CGPA are required");
      return;
    }

    const requestData = {
      company: { id: drive.companyId },
      driveDate: drive.driveDate,
      jobRole: drive.jobRole,
      requiredCgpa: drive.requiredCgpa,
      description: drive.description
    };

    api.post("/placement-drives", requestData).then(() => {
      setMessage("Placement drive added successfully");
      setDrive({ companyId: "", driveDate: "", jobRole: "", requiredCgpa: "", description: "" });
    }).catch(() => {
      setMessage("Placement drive add failed");
    });
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-7">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="page-title">Add Placement Drive</h3>
            {message && <div className="alert alert-info">{message}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Company</label>
                <select className="form-select" name="companyId" value={drive.companyId} onChange={handleChange}>
                  <option value="">Select Company</option>
                  {companies.map((company) => (
                    <option key={company.id} value={company.id}>{company.name}</option>
                  ))}
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Drive Date</label>
                <input className="form-control" type="date" name="driveDate" value={drive.driveDate} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Job Role</label>
                <input className="form-control" name="jobRole" value={drive.jobRole} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Required CGPA</label>
                <input className="form-control" type="number" step="0.01" name="requiredCgpa" value={drive.requiredCgpa} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea className="form-control" name="description" value={drive.description} onChange={handleChange}></textarea>
              </div>
              <button className="btn btn-success" type="submit">Add Drive</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddPlacementDrive;
