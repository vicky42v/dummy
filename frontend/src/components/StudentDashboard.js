import React from "react";
import { Link } from "react-router-dom";

const StudentDashboard = ({ student }) => {
  return (
    <div>
      <h2 className="page-title">Student Dashboard</h2>
      {student ? (
        <div className="alert alert-success">Welcome, {student.name}</div>
      ) : (
        <div className="alert alert-info">Please login to apply for placement drives.</div>
      )}
      <div className="row g-3">
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Companies</h5>
              <p>View companies, roles, package and minimum CGPA.</p>
              <Link className="btn btn-outline-primary" to="/companies">View Companies</Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Placement Drives</h5>
              <p>Check drive details and apply if eligible.</p>
              <Link className="btn btn-outline-primary" to="/drives">View Drives</Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Applications</h5>
              <p>Track application status.</p>
              <Link className="btn btn-outline-primary" to="/applications">View Applications</Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Certificates</h5>
              <p>Upload and track certificate verification.</p>
              <Link className="btn btn-outline-primary" to="/certificates">View Certificates</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
