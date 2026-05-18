import React, { useState } from "react";
import { BrowserRouter, Link, Route, Routes, useNavigate } from "react-router-dom";
import StudentDashboard from "./components/StudentDashboard";
import Register from "./components/Register";
import Login from "./components/Login";
import StudentProfile from "./components/StudentProfile";
import Companies from "./components/Companies";
import AddCompany from "./components/AddCompany";
import PlacementDrives from "./components/PlacementDrives";
import AddPlacementDrive from "./components/AddPlacementDrive";
import Applications from "./components/Applications";
import AddAdmin from "./components/AddAdmin";
import Certificates from "./components/Certificates";
import UploadCertificate from "./components/UploadCertificate";
import AdminCertificates from "./components/AdminCertificates";

function Navigation({ student, setStudent, admin, setAdmin }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("student");
    localStorage.removeItem("admin");
    setStudent(null);
    setAdmin(null);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Placement System</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="/companies">Companies</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/drives">Drives</Link></li>
            {admin && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/add-company">Add Company</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/add-drive">Add Drive</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/admin-certificates">Certificates</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/add-admin">Add Admin</Link></li>
              </>
            )}
            {student && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/profile">Profile</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/applications">Applications</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/certificates">Certificates</Link></li>
              </>
            )}
            {student || admin ? (
              <li className="nav-item"><button className="btn btn-outline-light btn-sm mt-1" onClick={logout}>Logout</button></li>
            ) : (
              <>
                <li className="nav-item"><Link className="nav-link" to="/register">Register</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

function App() {
  const [student, setStudent] = useState(() => {
    const savedStudent = localStorage.getItem("student");
    return savedStudent ? JSON.parse(savedStudent) : null;
  });

  const [admin, setAdmin] = useState(() => {
    const savedAdmin = localStorage.getItem("admin");
    return savedAdmin ? JSON.parse(savedAdmin) : null;
  });

  return (
    <BrowserRouter>
      <Navigation student={student} setStudent={setStudent} admin={admin} setAdmin={setAdmin} />
      <div className="container py-4">
        <Routes>
          <Route path="/" element={<StudentDashboard student={student} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login setStudent={setStudent} setAdmin={setAdmin} />} />
          <Route path="/add-admin" element={<AddAdmin />} />
          <Route path="/profile" element={<StudentProfile student={student} setStudent={setStudent} />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/add-company" element={<AddCompany />} />
          <Route path="/drives" element={<PlacementDrives student={student} />} />
          <Route path="/add-drive" element={<AddPlacementDrive />} />
          <Route path="/applications" element={<Applications student={student} />} />
          <Route path="/certificates" element={<Certificates student={student} />} />
          <Route path="/upload-certificate" element={<UploadCertificate student={student} />} />
          <Route path="/admin-certificates" element={<AdminCertificates />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
