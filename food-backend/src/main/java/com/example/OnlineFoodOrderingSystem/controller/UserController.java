package com.example.OnlineFoodOrderingSystem.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.OnlineFoodOrderingSystem.model.User;
import com.example.OnlineFoodOrderingSystem.service.UserService;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "*")

public class UserController {
    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userService.registerUser(user);
    }

   @PostMapping("/login")
public String login(@RequestBody User user) {

    System.out.println("Received Email: " + user.getEmail());
    System.out.println("Received Password: " + user.getPassword());

    User loggedInUser =
            userService.login(
                    user.getEmail(),
                    user.getPassword()
            );

    if (loggedInUser != null) {
        return "Login Successful";
    }

    return "Invalid Email or Password";
}

    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }
    
}
