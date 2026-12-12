package com.curd.operation.employeeDemo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.curd.operation.employeeDemo.dto.AuthRequest;
import com.curd.operation.employeeDemo.dto.AuthResponse;
import com.curd.operation.employeeDemo.util.JwtUtil;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

	@Autowired
	private JwtUtil jwtUtil;

	@PostMapping("/authenticate")
	public AuthResponse login(@RequestBody AuthRequest request) {

		System.out.println("========== LOGIN ==========");
		System.out.println("Username = " + request.getUsername());
		System.out.println("Password = " + request.getPassword());
		System.out.println("===========================");
		
		if ("admin".equals(request.getUsername()) && "admin123".equals(request.getPassword())) {

			String token = jwtUtil.generateToken(request.getUsername());

			return new AuthResponse(token);
		}

		throw new RuntimeException("Invalid Username or Password");
	}
}
