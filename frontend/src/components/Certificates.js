import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

const Certificates = ({ student }) => {
  const [certificates, setCertificates] = useState([]);
  const [message, setMessage] = useState("");

  const loadCertificates = () => {
    if (!student) {
      setMessage("Please login to view certificates");
      return;
    }

    api.get(`/certificates/student/${student.id}`).then((response) => {
      setCertificates(response.data);
    }).catch(() => {
      setMessage("Unable to load certificates");
    });
  };

  useEffect(() => {
    loadCertificates();
  }, [student]);

  const deleteCertificate = (id) => {
    api.delete(`/certificates/${id}`).then(() => {
      setMessage("Certificate deleted successfully");
      loadCertificates();
    }).catch(() => {
      setMessage("Unable to delete certificate");
    });
  };

  const badgeClass = (status) => {
    if (status === "APPROVED") {
      return "bg-success";
    }
    if (status === "REJECTED") {
      return "bg-danger";
    }
    return "bg-warning text-dark";
  };

  const fileLink = (fileUrl) => {
    if (!fileUrl) {
      return "#";
    }
    if (fileUrl.startsWith("http")) {
      return fileUrl;
    }
    return `${api.defaults.baseURL}${fileUrl}`;
  };

  if (!student) {
    return <div className="alert alert-warning">Please login to view certificates.</div>;
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="page-title mb-0">My Certificates</h2>
        <Link className="btn btn-primary" to="/upload-certificate">Upload Certificate</Link>
      </div>
      {message && <div className="alert alert-info">{message}</div>}
      <div className="table-responsive">
        <table className="table table-bordered table-striped bg-white">
          <thead className="table-dark">
            <tr>
              <th>Certificate Name</th>
              <th>Type</th>
              <th>File</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {certificates.map((certificate) => (
              <tr key={certificate.id}>
                <td>{certificate.certificateName}</td>
                <td>{certificate.certificateType}</td>
                <td>
                  <a href={fileLink(certificate.fileUrl)} target="_blank" rel="noreferrer">View File</a>
                </td>
                <td>
                  <span className={`badge status-badge ${badgeClass(certificate.verificationStatus)}`}>
                    {certificate.verificationStatus}
                  </span>
                </td>
                <td>
                  <button className="btn btn-sm btn-danger" onClick={() => deleteCertificate(certificate.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {certificates.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center">No certificates uploaded</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Certificates;
