package com.example.demo;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CompanyService {

@Autowired
CompanyRepository repo;

public List<CompanyEntity> listAll() {
    return repo.findAll();
}

public void save(CompanyEntity company) {
    repo.save(company);
}

public CompanyEntity get(Integer id) {
return repo.findById(id).get();
}

public void delete(Integer id) {
    repo.deleteById(id);
}
}
