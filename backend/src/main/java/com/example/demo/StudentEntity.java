package com.example.demo;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Table;

@Entity
@Table(name = "students")
public class StudentEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String name;
    private String email;
    private String password;
    private float cgpa;
    private String department;
    private String skills;

    public StudentEntity()
    {
    }

    public StudentEntity(Integer id, String name, String email, String password, float cgpa, String department, String skills)
    {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.cgpa = cgpa;
    this.department = department;
    this.skills = skills;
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
    public String getEmail()
    {
    return email;
    }
    public void setEmail(String email)
    {
    this.email = email;
    }
    public String getPassword()
    {
    return password;
    }
    public void setPassword(String password)
    {
    this.password = password;
    }
    public float getCgpa()
    {
    return cgpa;
    }
    public void setCgpa(float cgpa)
    {
    this.cgpa = cgpa;
    }
    public String getDepartment()
    {
    return department;
    }
    public void setDepartment(String department)
    {
    this.department = department;
    }
    public String getSkills()
    {
    return skills;
    }
    public void setSkills(String skills)
    {
    this.skills = skills;
    }
    @Override
    public String toString()
    {
    return "Student [id=" + id + ", name=" + name + ", email=" + email + ", password=" + password + ", cgpa=" + cgpa + ", department=" + department + ", skills=" + skills + "]";
    }
}
