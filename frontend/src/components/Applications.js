import React, { useEffect, useState } from "react";
import api from "../api";

const Applications = ({ student }) => {
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState("");

  const loadApplications = () => {
    if (!student) {
      setMessage("Please login to view applications");
      return;
    }

    api.get(`/applications/student/${student.id}`).then((response) => {
      setApplications(response.data);
    }).catch(() => {
      setMessage("Unable to load applications");
    });
  };

  useEffect(() => {
    loadApplications();
  }, [student]);

  if (!student) {
    return <div className="alert alert-warning">Please login to view applications.</div>;
  }

  return (
    <div>
      <h2 className="page-title">My Applications</h2>
      {message && <div className="alert alert-info">{message}</div>}
      <div className="table-responsive">
        <table className="table table-bordered table-striped bg-white">
          <thead className="table-dark">
            <tr>
              <th>Company</th>
              <th>Job Role</th>
              <th>Applied Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((application) => (
              <tr key={application.id}>
                <td>{application.placementDrive?.company?.name}</td>
                <td>{application.placementDrive?.jobRole}</td>
                <td>{application.appliedDate}</td>
                <td><span className="badge bg-primary status-badge">{application.applicationStatus}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Applications;
