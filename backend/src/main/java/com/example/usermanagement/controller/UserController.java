package com.example.usermanagement.controller;

import com.example.usermanagement.model.User;
import com.example.usermanagement.repository.UserRepository;
import com.example.usermanagement.repository.UserTypeRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserRepository userRepo;
    private final UserTypeRepository typeRepo;

    public UserController(UserRepository userRepo, UserTypeRepository typeRepo) {
        this.userRepo = userRepo;
        this.typeRepo = typeRepo;
    }

    @GetMapping
    public List<User> all() {
        return userRepo.findAll();
    }

    @GetMapping("/{id}")
    public Optional<User> getById(@PathVariable Long id){
        return userRepo.findById(id);
    }

    @PostMapping
    public User create(@RequestBody User u){
        return userRepo.save(u);
    }

    @PutMapping("/{id}")
    public User update(@PathVariable Long id, @RequestBody User u){
        u.setId(id);
        return userRepo.save(u);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id){
        userRepo.deleteById(id);
    }

}