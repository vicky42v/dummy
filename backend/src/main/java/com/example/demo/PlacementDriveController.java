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
@RequestMapping("/placement-drives")
@RestController
public class PlacementDriveController {

@Autowired
PlacementDriveService service;

@GetMapping
public List<PlacementDriveEntity> list()
{
return service.listAll();
}

@GetMapping("/{id}")
public ResponseEntity<PlacementDriveEntity> get(@PathVariable Integer id)
{
try
{
PlacementDriveEntity drive = service.get(id);
return new ResponseEntity<PlacementDriveEntity>(drive, HttpStatus.OK);
}
catch (NoSuchElementException e)
{
return new ResponseEntity<PlacementDriveEntity>(HttpStatus.NOT_FOUND);
}
}

@PostMapping
public void add(@RequestBody PlacementDriveEntity drive)
{
service.save(drive);
}

@PutMapping("/{id}")
public ResponseEntity<?> update(@RequestBody PlacementDriveEntity drive, @PathVariable Integer id)
{
try
{
PlacementDriveEntity existDrive = service.get(id);
drive.setId(id);
service.save(drive);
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
