package com.example.demo;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ApplicationRepository extends JpaRepository<ApplicationEntity, Integer>{

    List<ApplicationEntity> findByStudent_Id(Integer studentId);

    Optional<ApplicationEntity> findByStudent_IdAndPlacementDrive_Id(Integer studentId, Integer placementDriveId);
}
