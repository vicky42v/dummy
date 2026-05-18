import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const UploadCertificate = ({ student }) => {
  const navigate = useNavigate();
  const [certificate, setCertificate] = useState({
    certificateName: "",
    certificateType: ""
  });
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleChange = (e) => {
    setCertificate({ ...certificate, [e.target.name]: e.target.value });
  };

  const saveCertificate = (e) => {
    e.preventDefault();
    setMessage("");

    if (!student) {
      setMessage("Please login to upload certificates");
      return;
    }

    if (!certificate.certificateName || !certificate.certificateType || !file) {
      setMessage("Please fill all fields");
      return;
    }

    const certificateData = new FormData();
    certificateData.append("studentId", student.id);
    certificateData.append("certificateName", certificate.certificateName);
    certificateData.append("certificateType", certificate.certificateType);
    certificateData.append("file", file);

    setUploading(true);

    api.post("/certificates", certificateData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    }).then(() => {
      setMessage("Certificate uploaded successfully");
      setCertificate({
        certificateName: "",
        certificateType: ""
      });
      setFile(null);
      setTimeout(() => {
        navigate("/certificates");
      }, 700);
    }).catch((error) => {
      setMessage(error.response?.data || "Unable to upload certificate");
    }).finally(() => {
      setUploading(false);
    });
  };

  if (!student) {
    return <div className="alert alert-warning">Please login to upload certificates.</div>;
  }

  return (
    <div>
      <h2 className="page-title">Upload Certificate</h2>
      {message && <div className="alert alert-info">{message}</div>}
      <div className="card shadow-sm">
        <div className="card-body">
          <form onSubmit={saveCertificate}>
            <div className="mb-3">
              <label className="form-label">Certificate Name</label>
              <input
                type="text"
                name="certificateName"
                className="form-control"
                value={certificate.certificateName}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Certificate Type</label>
              <select
                name="certificateType"
                className="form-control"
                value={certificate.certificateType}
                onChange={handleChange}
              >
                <option value="">Select Type</option>
                <option value="COURSE">Course</option>
                <option value="INTERNSHIP">Internship</option>
                <option value="WORKSHOP">Workshop</option>
                <option value="ACHIEVEMENT">Achievement</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Certificate File</label>
              <input
                type="file"
                className="form-control"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setFile(e.target.files[0] || null)}
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={uploading}>
              {uploading ? "Uploading..." : "Upload"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadCertificate;
