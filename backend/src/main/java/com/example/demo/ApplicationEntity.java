package com.example.demo;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "applications")
public class ApplicationEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @ManyToOne
    @JoinColumn(name = "student_id")
    private StudentEntity student;
    @ManyToOne
    @JoinColumn(name = "placement_drive_id")
    private PlacementDriveEntity placementDrive;
    @Column(name = "application_status")
    private String applicationStatus;
    @Column(name = "applied_date")
    private LocalDate appliedDate;

    public ApplicationEntity()
    {
    }

    public ApplicationEntity(Integer id, StudentEntity student, PlacementDriveEntity placementDrive, String applicationStatus, LocalDate appliedDate)
    {
    this.id = id;
    this.student = student;
    this.placementDrive = placementDrive;
    this.applicationStatus = applicationStatus;
    this.appliedDate = appliedDate;
    }

    public Integer getId()
    {
    return id;
    }
    public void setId(Integer id)
    {
    this.id = id;
    }
    public StudentEntity getStudent()
    {
    return student;
    }
    public void setStudent(StudentEntity student)
    {
    this.student = student;
    }
    public PlacementDriveEntity getPlacementDrive()
    {
    return placementDrive;
    }
    public void setPlacementDrive(PlacementDriveEntity placementDrive)
    {
    this.placementDrive = placementDrive;
    }
    public String getApplicationStatus()
    {
    return applicationStatus;
    }
    public void setApplicationStatus(String applicationStatus)
    {
    this.applicationStatus = applicationStatus;
    }
    public LocalDate getAppliedDate()
    {
    return appliedDate;
    }
    public void setAppliedDate(LocalDate appliedDate)
    {
    this.appliedDate = appliedDate;
    }
    @Override
    public String toString()
    {
    return "Application [id=" + id + ", student=" + student + ", placementDrive=" + placementDrive + ", applicationStatus=" + applicationStatus + ", appliedDate=" + appliedDate + "]";
    }
}
