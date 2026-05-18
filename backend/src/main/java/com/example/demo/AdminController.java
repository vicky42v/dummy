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
@RequestMapping("/admins")
@RestController
public class AdminController {

@Autowired
AdminService service;

@GetMapping
public List<AdminEntity> list()
{
return service.listAll();
}

@GetMapping("/{id}")
public ResponseEntity<AdminEntity> get(@PathVariable Integer id)
{
try
{
AdminEntity admin = service.get(id);
return new ResponseEntity<AdminEntity>(admin, HttpStatus.OK);
}
catch (NoSuchElementException e)
{
return new ResponseEntity<AdminEntity>(HttpStatus.NOT_FOUND);
}
}

@PostMapping
public void add(@RequestBody AdminEntity admin)
{
service.save(admin);
}

@PostMapping("/login")
public ResponseEntity<AdminEntity> login(@RequestBody AdminEntity admin)
{
Optional<AdminEntity> loginAdmin = service.login(admin.getUsername(), admin.getPassword());
if (loginAdmin.isPresent())
{
return new ResponseEntity<AdminEntity>(loginAdmin.get(), HttpStatus.OK);
}
return new ResponseEntity<AdminEntity>(HttpStatus.UNAUTHORIZED);
}

@PutMapping("/{id}")
public ResponseEntity<?> update(@RequestBody AdminEntity admin, @PathVariable Integer id)
{
try
{
AdminEntity existAdmin = service.get(id);
admin.setId(id);
service.save(admin);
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
