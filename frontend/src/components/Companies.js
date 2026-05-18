import React, { useEffect, useState } from "react";
import api from "../api";

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [message, setMessage] = useState("");

  const loadCompanies = () => {
    api.get("/companies").then((response) => {
      setCompanies(response.data);
    }).catch(() => {
      setMessage("Unable to load companies");
    });
  };

  useEffect(() => {
    loadCompanies();
  }, []);

  return (
    <div>
      <h2 className="page-title">Companies</h2>
      {message && <div className="alert alert-danger">{message}</div>}
      <div className="row g-3">
        {companies.map((company) => (
          <div className="col-md-4" key={company.id}>
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5>{company.name}</h5>
                <p className="mb-1"><strong>Location:</strong> {company.location}</p>
                <p className="mb-1"><strong>Job Role:</strong> {company.jobRole}</p>
                <p className="mb-1"><strong>Package:</strong> {company.packageAmount}</p>
                <p className="mb-0"><strong>Minimum CGPA:</strong> {company.requiredCgpa}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Companies;
