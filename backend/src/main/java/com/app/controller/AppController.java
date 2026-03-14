package com.app.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class AppController {

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "UP", "message", "Backend is running!");
    }

    @GetMapping("/products")
    public List<Map<String, Object>> getProducts() {
        return List.of(
            Map.of("id", 1, "name", "Laptop", "price", 999.99),
            Map.of("id", 2, "name", "Phone",  "price", 499.99),
            Map.of("id", 3, "name", "Tablet", "price", 299.99)
        );
    }

    @PostMapping("/products")
    public Map<String, Object> addProduct(@RequestBody Map<String, Object> product) {
        product.put("id", new Random().nextInt(1000));
        return product;
    }
}
