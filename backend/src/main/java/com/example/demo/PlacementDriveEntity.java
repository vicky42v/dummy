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
@Table(name = "placement_drives")
public class PlacementDriveEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @ManyToOne
    @JoinColumn(name = "company_id")
    private CompanyEntity company;
    @Column(name = "drive_date")
    private LocalDate driveDate;
    @Column(name = "job_role")
    private String jobRole;
    @Column(name = "required_cgpa")
    private float requiredCgpa;
    private String description;

    public PlacementDriveEntity()
    {
    }

    public PlacementDriveEntity(Integer id, CompanyEntity company, LocalDate driveDate, String jobRole, float requiredCgpa, String description)
    {
    this.id = id;
    this.company = company;
    this.driveDate = driveDate;
    this.jobRole = jobRole;
    this.requiredCgpa = requiredCgpa;
    this.description = description;
    }

    public Integer getId()
    {
    return id;
    }
    public void setId(Integer id)
    {
    this.id = id;
    }
    public CompanyEntity getCompany()
    {
    return company;
    }
    public void setCompany(CompanyEntity company)
    {
    this.company = company;
    }
    public LocalDate getDriveDate()
    {
    return driveDate;
    }
    public void setDriveDate(LocalDate driveDate)
    {
    this.driveDate = driveDate;
    }
    public String getJobRole()
    {
    return jobRole;
    }
    public void setJobRole(String jobRole)
    {
    this.jobRole = jobRole;
    }
    public float getRequiredCgpa()
    {
    return requiredCgpa;
    }
    public void setRequiredCgpa(float requiredCgpa)
    {
    this.requiredCgpa = requiredCgpa;
    }
    public String getDescription()
    {
    return description;
    }
    public void setDescription(String description)
    {
    this.description = description;
    }
    @Override
    public String toString()
    {
    return "PlacementDrive [id=" + id + ", company=" + company + ", driveDate=" + driveDate + ", jobRole=" + jobRole + ", requiredCgpa=" + requiredCgpa + ", description=" + description + "]";
    }
}
