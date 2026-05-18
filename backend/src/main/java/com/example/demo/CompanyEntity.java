package com.example.demo;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Table;

@Entity
@Table(name = "companies")
public class CompanyEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String name;
    private String location;
    @Column(name = "job_role")
    private String jobRole;
    @Column(name = "package_amount")
    private float packageAmount;
    @Column(name = "required_cgpa")
    private float requiredCgpa;

    public CompanyEntity()
    {
    }

    public CompanyEntity(Integer id, String name, String location, String jobRole, float packageAmount, float requiredCgpa)
    {
    this.id = id;
    this.name = name;
    this.location = location;
    this.jobRole = jobRole;
    this.packageAmount = packageAmount;
    this.requiredCgpa = requiredCgpa;
    }

    public Integer getId()
    {
    return id;
    }
    public void setId(Integer id)
    {
    this.id = id;
    }
    public String getName()
    {
    return name;
    }
    public void setName(String name)
    {
    this.name = name;
    }
    public String getLocation()
    {
    return location;
    }
    public void setLocation(String location)
    {
    this.location = location;
    }
    public String getJobRole()
    {
    return jobRole;
    }
    public void setJobRole(String jobRole)
    {
    this.jobRole = jobRole;
    }
    public float getPackageAmount()
    {
    return packageAmount;
    }
    public void setPackageAmount(float packageAmount)
    {
    this.packageAmount = packageAmount;
    }
    public float getRequiredCgpa()
    {
    return requiredCgpa;
    }
    public void setRequiredCgpa(float requiredCgpa)
    {
    this.requiredCgpa = requiredCgpa;
    }
    @Override
    public String toString()
    {
    return "Company [id=" + id + ", name=" + name + ", location=" + location + ", jobRole=" + jobRole + ", packageAmount=" + packageAmount + ", requiredCgpa=" + requiredCgpa + "]";
    }
}
