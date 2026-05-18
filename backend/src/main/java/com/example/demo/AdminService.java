package com.example.demo;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AdminService {

@Autowired
AdminRepository repo;

public List<AdminEntity> listAll() {
    return repo.findAll();
}

public void save(AdminEntity admin) {
    repo.save(admin);
}

public AdminEntity get(Integer id) {
return repo.findById(id).get();
}

public void delete(Integer id) {
    repo.deleteById(id);
}

public Optional<AdminEntity> login(String username, String password) {
    return repo.findByUsernameAndPassword(username, password);
}
}
