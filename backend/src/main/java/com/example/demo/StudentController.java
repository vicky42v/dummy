package com.example.demo;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "*")
@RequestMapping("/students")
@RestController
public class StudentController {

@Autowired
StudentService service;

@GetMapping
public List<StudentEntity> list()
{
return service.listAll();
}

@GetMapping("/{id}")
public ResponseEntity<StudentEntity> get(@PathVariable Integer id)
{
try
{
StudentEntity student = service.get(id);
return new ResponseEntity<StudentEntity>(student, HttpStatus.OK);
}
catch (NoSuchElementException e)
{
return new ResponseEntity<StudentEntity>(HttpStatus.NOT_FOUND);
}
}

@PostMapping
public void add(@RequestBody StudentEntity student)
{
service.save(student);
}

@PostMapping("/login")
public ResponseEntity<StudentEntity> login(@RequestBody StudentEntity student)
{
Optional<StudentEntity> loginStudent = service.login(student.getEmail(), student.getPassword());
if (loginStudent.isPresent())
{
return new ResponseEntity<StudentEntity>(loginStudent.get(), HttpStatus.OK);
}
return new ResponseEntity<StudentEntity>(HttpStatus.UNAUTHORIZED);
}

@PutMapping("/{id}")
public ResponseEntity<?> update(@RequestBody StudentEntity student, @PathVariable Integer id)
{
try
{
StudentEntity existStudent = service.get(id);
student.setId(id);
service.save(student);
return new ResponseEntity<>(HttpStatus.OK);
}
catch (NoSuchElementException e)
{
return new ResponseEntity<>(HttpStatus.NOT_FOUND);
}
}

@DeleteMapping("/{id}")
public void delete(@PathVariable Integer id)
{
service.delete(id);
}
}
