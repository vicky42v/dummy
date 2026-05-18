package com.example.demo;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class CertificateService {

@Autowired
CertificateRepository repo;

@Autowired
StudentService studentService;

public List<CertificateEntity> listAll() {
    return repo.findAll();
}

public List<CertificateEntity> listByStudent(Integer studentId) {
    return repo.findByStudent_Id(studentId);
}

public CertificateEntity get(Integer id) {
return repo.findById(id).get();
}

public void save(CertificateEntity certificate) {
    if (certificate.getVerificationStatus() == null || certificate.getVerificationStatus().isEmpty()) {
        certificate.setVerificationStatus("PENDING");
    }
    if (certificate.getStudent() != null && certificate.getStudent().getId() != null) {
        StudentEntity student = studentService.get(certificate.getStudent().getId());
        certificate.setStudent(student);
    }
    repo.save(certificate);
}

public CertificateEntity saveWithFile(Integer studentId, String certificateName, String certificateType, MultipartFile file) throws IOException {
    if (file == null || file.isEmpty()) {
        throw new IllegalArgumentException("Please select a certificate file");
    }

    StudentEntity student = studentService.get(studentId);

    String originalFileName = file.getOriginalFilename();
    if (originalFileName == null || originalFileName.isEmpty()) {
        originalFileName = "certificate";
    }

    String cleanFileName = originalFileName.replaceAll("[^a-zA-Z0-9._-]", "_");
    String savedFileName = UUID.randomUUID().toString() + "_" + cleanFileName;
    Path uploadPath = Paths.get("uploads", "certificates").toAbsolutePath().normalize();
    Files.createDirectories(uploadPath);
    Path filePath = uploadPath.resolve(savedFileName);
    Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

    CertificateEntity certificate = new CertificateEntity();
    certificate.setStudent(student);
    certificate.setCertificateName(certificateName);
    certificate.setCertificateType(certificateType);
    certificate.setFileUrl("/uploads/certificates/" + savedFileName);
    certificate.setVerificationStatus("PENDING");
    return repo.save(certificate);
}

public void delete(Integer id) {
    repo.deleteById(id);
}

public CertificateEntity approve(Integer id) {
    CertificateEntity certificate = get(id);
    certificate.setVerificationStatus("APPROVED");
    return repo.save(certificate);
}

public CertificateEntity reject(Integer id) {
    CertificateEntity certificate = get(id);
    certificate.setVerificationStatus("REJECTED");
    return repo.save(certificate);
}
}
