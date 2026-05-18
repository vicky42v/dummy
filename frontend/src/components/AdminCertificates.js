import React, { useEffect, useState } from "react";
import api from "../api";

const AdminCertificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [message, setMessage] = useState("");

  const loadCertificates = () => {
    api.get("/certificates").then((response) => {
      setCertificates(response.data);
    }).catch(() => {
      setMessage("Unable to load certificates");
    });
  };

  useEffect(() => {
    loadCertificates();
  }, []);

  const approveCertificate = (id) => {
    api.put(`/certificates/${id}/approve`).then(() => {
      setMessage("Certificate approved successfully");
      loadCertificates();
    }).catch(() => {
      setMessage("Unable to approve certificate");
    });
  };

  const rejectCertificate = (id) => {
    api.put(`/certificates/${id}/reject`).then(() => {
      setMessage("Certificate rejected successfully");
      loadCertificates();
    }).catch(() => {
      setMessage("Unable to reject certificate");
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

  return (
    <div>
      <h2 className="page-title">Certificate Verification</h2>
      {message && <div className="alert alert-info">{message}</div>}
      <div className="table-responsive">
        <table className="table table-bordered table-striped bg-white">
          <thead className="table-dark">
            <tr>
              <th>Student</th>
              <th>Email</th>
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
                <td>{certificate.student?.name}</td>
                <td>{certificate.student?.email}</td>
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
                  <button className="btn btn-sm btn-success me-2" onClick={() => approveCertificate(certificate.id)}>Approve</button>
                  <button className="btn btn-sm btn-danger" onClick={() => rejectCertificate(certificate.id)}>Reject</button>
                </td>
              </tr>
            ))}
            {certificates.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center">No certificates found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCertificates;
