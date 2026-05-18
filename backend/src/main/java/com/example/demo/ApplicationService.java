package com.example.demo;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ApplicationService {

@Autowired
ApplicationRepository repo;

@Autowired
StudentService studentService;

@Autowired
PlacementDriveService placementDriveService;

public List<ApplicationEntity> listAll() {
    return repo.findAll();
}

public List<ApplicationEntity> listByStudent(Integer studentId) {
    return repo.findByStudent_Id(studentId);
}

public ApplicationEntity get(Integer id) {
return repo.findById(id).get();
}

public ApplicationEntity apply(Integer studentId, Integer driveId) {
    StudentEntity student = studentService.get(studentId);
    PlacementDriveEntity drive = placementDriveService.get(driveId);

    if (repo.findByStudent_IdAndPlacementDrive_Id(studentId, driveId).isPresent()) {
        throw new IllegalStateException("Already Applied");
    }

    float requiredCgpa = drive.getRequiredCgpa();
    if (drive.getCompany() != null && drive.getCompany().getRequiredCgpa() > requiredCgpa) {
        requiredCgpa = drive.getCompany().getRequiredCgpa();
    }

    if (student.getCgpa() < requiredCgpa) {
        throw new IllegalStateException("Not Eligible");
    }

    ApplicationEntity application = new ApplicationEntity();
    application.setStudent(student);
    application.setPlacementDrive(drive);
    application.setApplicationStatus("Applied");
    application.setAppliedDate(LocalDate.now());
    return repo.save(application);
}

public void save(ApplicationEntity application) {
    repo.save(application);
}

public void delete(Integer id) {
    repo.deleteById(id);
}
}
