package com.example.demo;

import java.io.IOException;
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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@CrossOrigin(origins = "*")
@RequestMapping("/certificates")
@RestController
public class CertificateController {

@Autowired
CertificateService service;

@GetMapping
public List<CertificateEntity> list()
{
return service.listAll();
}

@GetMapping("/{id}")
public ResponseEntity<CertificateEntity> get(@PathVariable Integer id)
{
try
{
CertificateEntity certificate = service.get(id);
return new ResponseEntity<CertificateEntity>(certificate, HttpStatus.OK);
}
catch (NoSuchElementException e)
{
return new ResponseEntity<CertificateEntity>(HttpStatus.NOT_FOUND);
}
}

@GetMapping("/student/{studentId}")
public List<CertificateEntity> listByStudent(@PathVariable Integer studentId)
{
return service.listByStudent(studentId);
}

@PostMapping
public ResponseEntity<?> add(@RequestParam("studentId") Integer studentId, @RequestParam("certificateName") String certificateName, @RequestParam("certificateType") String certificateType, @RequestParam("file") MultipartFile file)
{
try
{
CertificateEntity certificate = service.saveWithFile(studentId, certificateName, certificateType, file);
return new ResponseEntity<CertificateEntity>(certificate, HttpStatus.OK);
}
catch (NoSuchElementException e)
{
return new ResponseEntity<String>("Student not found", HttpStatus.NOT_FOUND);
}
catch (IllegalArgumentException e)
{
return new ResponseEntity<String>(e.getMessage(), HttpStatus.BAD_REQUEST);
}
catch (IOException e)
{
return new ResponseEntity<String>("File upload failed", HttpStatus.INTERNAL_SERVER_ERROR);
}
}

@PutMapping("/{id}")
public ResponseEntity<?> update(@RequestBody CertificateEntity certificate, @PathVariable Integer id)
{
try
{
CertificateEntity existCertificate = service.get(id);
certificate.setId(id);
service.save(certificate);
return new ResponseEntity<>(HttpStatus.OK);
}
catch (NoSuchElementException e)
{
return new ResponseEntity<>(HttpStatus.NOT_FOUND);
}
}

@PutMapping("/{id}/approve")
public ResponseEntity<?> approve(@PathVariable Integer id)
{
try
{
service.approve(id);
return new ResponseEntity<>(HttpStatus.OK);
}
catch (NoSuchElementException e)
{
return new ResponseEntity<>(HttpStatus.NOT_FOUND);
}
}

@PutMapping("/{id}/reject")
public ResponseEntity<?> reject(@PathVariable Integer id)
{
try
{
service.reject(id);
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
