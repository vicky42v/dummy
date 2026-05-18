package com.example.demo;

import java.util.List;
import java.util.NoSuchElementException;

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
@RequestMapping("/applications")
@RestController
public class ApplicationController {

@Autowired
ApplicationService service;

@GetMapping
public List<ApplicationEntity> list()
{
return service.listAll();
}

@GetMapping("/student/{studentId}")
public List<ApplicationEntity> listByStudent(@PathVariable Integer studentId)
{
return service.listByStudent(studentId);
}

@PostMapping("/apply/{studentId}/{driveId}")
public ResponseEntity<?> apply(@PathVariable Integer studentId, @PathVariable Integer driveId)
{
try
{
ApplicationEntity application = service.apply(studentId, driveId);
return new ResponseEntity<ApplicationEntity>(application, HttpStatus.OK);
}
catch (IllegalStateException e)
{
return new ResponseEntity<String>(e.getMessage(), HttpStatus.BAD_REQUEST);
}
catch (NoSuchElementException e)
{
return new ResponseEntity<String>("Student or Drive not found", HttpStatus.NOT_FOUND);
}
}

@PutMapping("/{id}/status")
public ResponseEntity<?> updateStatus(@RequestBody ApplicationEntity application, @PathVariable Integer id)
{
try
{
ApplicationEntity existApplication = service.get(id);
existApplication.setApplicationStatus(application.getApplicationStatus());
service.save(existApplication);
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
