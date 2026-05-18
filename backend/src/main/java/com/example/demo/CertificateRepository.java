package com.example.demo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CertificateRepository extends JpaRepository<CertificateEntity, Integer>{

    List<CertificateEntity> findByStudent_Id(Integer studentId);
}
