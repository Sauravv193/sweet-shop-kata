package com.sweetshop.backend.controller;

import com.sweetshop.backend.model.User;
import com.sweetshop.backend.repository.UserRepository;
import com.sweetshop.backend.security.JwtUtils;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Controller responsible for handling User Authentication (Registration and Login).
 * Follows SRP: Only handles Auth logic, delegating security details to JwtUtils and data access to Repository.
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    // Constructor Injection (Better for testing and immutability)
    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtils jwtUtils) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtils = jwtUtils;
    }

    /**
     * Registers a new user with the default role of "USER".
     * @param body Map containing "username" and "password"
     * @return Success message
     */
    @PostMapping("/register")
    public String register(@RequestBody Map<String, String> body) {
        if (userRepository.existsByUsername(body.get("username"))) {
            throw new RuntimeException("Username already exists");
        }

        // Create new user entity
        User user = new User(
                body.get("username"),
                passwordEncoder.encode(body.get("password")),
                "USER" // Default role assignment
        );

        userRepository.save(user);
        return "User registered successfully!";
    }

    /**
     * Authenticates a user and returns a JWT token along with their Role.
     * @param body Map containing "username" and "password"
     * @return Map containing "token" and "role"
     */
    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> body) {
        // 1. Find user in DB
        User user = userRepository.findByUsername(body.get("username"))
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 2. Validate Password
        if (!passwordEncoder.matches(body.get("password"), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        // 3. Generate Token
        String token = jwtUtils.generateToken(user.getUsername());

        // 4. Return Token AND Role (Critical for Frontend logic)
        return Map.of(
                "token", token,
                "role", user.getRole()
        );
    }
}