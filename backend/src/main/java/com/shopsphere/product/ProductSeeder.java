package com.shopsphere.product;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.util.List;

@Component
public class ProductSeeder implements CommandLineRunner {
    private final ProductRepository repository;
    public ProductSeeder(ProductRepository repository) { this.repository = repository; }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) return;
        repository.saveAll(List.of(
            new Product("Everyday Canvas Tote", "Accessories", new BigDecimal("32.00"),
                "A thoughtfully made carry-all for everyday plans.", "https://images.unsplash.com/photo-1544816155-12df9643f363?w=900", "BESTSELLER", true),
            new Product("Studio Ceramic Set", "Home", new BigDecimal("48.00"),
                "A calm, tactile ceramic set for slow mornings.", "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=900", "NEW", true),
            new Product("Cloud Knit Sweater", "Clothing", new BigDecimal("86.00"),
                "Soft texture, relaxed shape, easy layering.", "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900", "POPULAR", true),
            new Product("Everyday Runner", "Footwear", new BigDecimal("74.00"),
                "Lightweight comfort designed to keep you moving.", "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900", null, true),
            new Product("Minimal Desk Lamp", "Home", new BigDecimal("59.00"),
                "Warm, focused light for your favourite corner.", "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900", null, false),
            new Product("Weekend Crossbody", "Accessories", new BigDecimal("64.00"),
                "A compact companion with room for the essentials.", "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900", "LIMITED", true),
            new Product("Modern Timepiece", "Accessories", new BigDecimal("112.00"),
                "An understated design that goes with everything.", "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900", null, false),
            new Product("Essential Water Bottle", "Lifestyle", new BigDecimal("24.00"),
                "Reusable, durable and ready for every day.", "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900", null, false)
        ));
    }
}
