package com.example.demo;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "certificates")
public class CertificateEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @ManyToOne
    @JoinColumn(name = "student_id")
    private StudentEntity student;
    @Column(name = "certificate_name")
    private String certificateName;
    @Column(name = "certificate_type")
    private String certificateType;
    @Column(name = "file_url")
    private String fileUrl;
    @Column(name = "verification_status")
    private String verificationStatus = "PENDING";

    public CertificateEntity()
    {
    }

    public CertificateEntity(Integer id, StudentEntity student, String certificateName, String certificateType, String fileUrl, String verificationStatus)
    {
    this.id = id;
    this.student = student;
    this.certificateName = certificateName;
    this.certificateType = certificateType;
    this.fileUrl = fileUrl;
    this.verificationStatus = verificationStatus;
    }

    public Integer getId()
    {
    return id;
    }
    public void setId(Integer id)
    {
    this.id = id;
    }
    public StudentEntity getStudent()
    {
    return student;
    }
    public void setStudent(StudentEntity student)
    {
    this.student = student;
    }
    public String getCertificateName()
    {
    return certificateName;
    }
    public void setCertificateName(String certificateName)
    {
    this.certificateName = certificateName;
    }
    public String getCertificateType()
    {
    return certificateType;
    }
    public void setCertificateType(String certificateType)
    {
    this.certificateType = certificateType;
    }
    public String getFileUrl()
    {
    return fileUrl;
    }
    public void setFileUrl(String fileUrl)
    {
    this.fileUrl = fileUrl;
    }
    public String getVerificationStatus()
    {
    return verificationStatus;
    }
    public void setVerificationStatus(String verificationStatus)
    {
    this.verificationStatus = verificationStatus;
    }
    @Override
    public String toString()
    {
    return "Certificate [id=" + id + ", student=" + student + ", certificateName=" + certificateName + ", certificateType=" + certificateType + ", fileUrl=" + fileUrl + ", verificationStatus=" + verificationStatus + "]";
    }
}
