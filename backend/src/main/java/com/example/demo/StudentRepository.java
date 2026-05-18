package com.example.demo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<StudentEntity, Integer>{

    Optional<StudentEntity> findByEmailAndPassword(String email, String password);
}
