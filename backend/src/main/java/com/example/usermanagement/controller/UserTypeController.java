package com.example.usermanagement.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;


import com.example.usermanagement.model.UserType;
import com.example.usermanagement.repository.UserTypeRepository;
@RestController
@RequestMapping("/api/user-types")
@CrossOrigin(origins = "*")
public class UserTypeController{

    private final UserTypeRepository repo;

    public UserTypeController(UserTypeRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<UserType> all(){
        return repo.findAll();
    }

    @PostMapping
    public UserType create(@RequestBody UserType t){
        return repo.save(t);
    }

    @PutMapping("/{id}")
    public UserType update(@PathVariable Long id, @RequestBody UserType t){
        t.setId(id);
        return repo.save(t);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id){
        repo.deleteById(id);
    }
    



    
    
}