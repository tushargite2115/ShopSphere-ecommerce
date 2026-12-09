package com.shopsphere.product;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api")
public class ProductController {
    private final ProductRepository repository;
    public ProductController(ProductRepository repository) { this.repository = repository; }

    @GetMapping("/products")
    public List<Product> products() { return repository.findByActiveTrueOrderByIdAsc(); }

    @GetMapping("/products/{id}")
    public Product product(@PathVariable Long id) {
        return repository.findById(id)
                .filter(Product::isActive)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found"));
    }

    @GetMapping("/categories")
    public List<String> categories() {
        return repository.findByActiveTrueOrderByIdAsc().stream()
                .map(Product::getCategory).distinct().sorted().toList();
    }
}
