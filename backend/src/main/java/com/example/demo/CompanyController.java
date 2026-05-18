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
@RequestMapping("/companies")
@RestController
public class CompanyController {

@Autowired
CompanyService service;

@GetMapping
public List<CompanyEntity> list()
{
return service.listAll();
}

@GetMapping("/{id}")
public ResponseEntity<CompanyEntity> get(@PathVariable Integer id)
{
try
{
CompanyEntity company = service.get(id);
return new ResponseEntity<CompanyEntity>(company, HttpStatus.OK);
}
catch (NoSuchElementException e)
{
return new ResponseEntity<CompanyEntity>(HttpStatus.NOT_FOUND);
}
}

@PostMapping
public void add(@RequestBody CompanyEntity company)
{
service.save(company);
}

@PutMapping("/{id}")
public ResponseEntity<?> update(@RequestBody CompanyEntity company, @PathVariable Integer id)
{
try
{
CompanyEntity existCompany = service.get(id);
company.setId(id);
service.save(company);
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
