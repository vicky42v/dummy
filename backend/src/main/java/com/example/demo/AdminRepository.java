package com.example.demo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface AdminRepository extends JpaRepository<AdminEntity, Integer>{

    Optional<AdminEntity> findByUsernameAndPassword(String username, String password);

    boolean existsByUsername(String username);
}