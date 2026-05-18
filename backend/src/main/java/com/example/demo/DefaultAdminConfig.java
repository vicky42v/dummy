package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DefaultAdminConfig implements CommandLineRunner {

@Autowired
AdminRepository repo;

@Override
public void run(String... args) throws Exception {
    if (!repo.existsByUsername("admin")) {
        AdminEntity admin = new AdminEntity();
        admin.setUsername("admin");
        admin.setPassword("admin123");
        repo.save(admin);
    }
}
}