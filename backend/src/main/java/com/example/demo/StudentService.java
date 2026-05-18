package com.example.demo;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class StudentService {

@Autowired
StudentRepository repo;

public List<StudentEntity> listAll() {
    return repo.findAll();
}

public void save(StudentEntity student) {
    repo.save(student);
}

public StudentEntity get(Integer id) {
return repo.findById(id).get();
}

public void delete(Integer id) {
    repo.deleteById(id);
}

public Optional<StudentEntity> login(String email, String password) {
    return repo.findByEmailAndPassword(email, password);
}
}
