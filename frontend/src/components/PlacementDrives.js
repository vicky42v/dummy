import React, { useEffect, useState } from "react";
import api from "../api";

const PlacementDrives = ({ student }) => {
  const [drives, setDrives] = useState([]);
  const [message, setMessage] = useState("");

  const loadDrives = () => {
    api.get("/placement-drives").then((response) => {
      setDrives(response.data);
    }).catch(() => {
      setMessage("Unable to load placement drives");
    });
  };

  useEffect(() => {
    loadDrives();
  }, []);

  const requiredCgpa = (drive) => {
    const driveCgpa = Number(drive.requiredCgpa || 0);
    const companyCgpa = Number(drive.company?.requiredCgpa || 0);
    return Math.max(driveCgpa, companyCgpa);
  };

  const isEligible = (drive) => {
    return student && Number(student.cgpa) >= requiredCgpa(drive);
  };

  const applyNow = (driveId) => {
    if (!student) {
      setMessage("Please login before applying");
      return;
    }

    api.post(`/applications/apply/${student.id}/${driveId}`).then(() => {
      setMessage("Application submitted successfully");
    }).catch((error) => {
      setMessage(error.response?.data || "Application failed");
    });
  };

  return (
    <div>
      <h2 className="page-title">Placement Drives</h2>
      {message && <div className="alert alert-info">{message}</div>}
      <div className="row g-3">
        {drives.map((drive) => (
          <div className="col-md-4" key={drive.id}>
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5>{drive.company?.name}</h5>
                <p className="mb-1"><strong>Job Role:</strong> {drive.jobRole}</p>
                <p className="mb-1"><strong>Drive Date:</strong> {drive.driveDate}</p>
                <p className="mb-1"><strong>Required CGPA:</strong> {requiredCgpa(drive)}</p>
                <p className="mb-1"><strong>Package:</strong> {drive.company?.packageAmount}</p>
                <p>{drive.description}</p>
                {isEligible(drive) ? (
                  <button className="btn btn-success" onClick={() => applyNow(drive.id)}>Apply Now</button>
                ) : (
                  <button className="btn btn-secondary" disabled>Not Eligible</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlacementDrives;
