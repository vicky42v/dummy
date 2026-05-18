package com.example.demo;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PlacementDriveService {

@Autowired
PlacementDriveRepository repo;

@Autowired
CompanyService companyService;

public List<PlacementDriveEntity> listAll() {
    return repo.findAll();
}

public void save(PlacementDriveEntity drive) {
    if (drive.getCompany() != null && drive.getCompany().getId() != null) {
        CompanyEntity company = companyService.get(drive.getCompany().getId());
        drive.setCompany(company);
    }
    repo.save(drive);
}

public PlacementDriveEntity get(Integer id) {
return repo.findById(id).get();
}

public void delete(Integer id) {
    repo.deleteById(id);
}
}
