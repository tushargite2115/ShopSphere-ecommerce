package com.shopsphere.product;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "products")
public class Product {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 140)
    private String name;
    @Column(nullable = false, length = 80)
    private String category;
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;
    @Column(length = 600)
    private String description;
    @Column(length = 800)
    private String imageUrl;
    private String badge;
    private boolean featured;
    private boolean active = true;

    protected Product() {}

    public Product(String name, String category, BigDecimal price, String description,
                   String imageUrl, String badge, boolean featured) {
        this.name = name; this.category = category; this.price = price;
        this.description = description; this.imageUrl = imageUrl;
        this.badge = badge; this.featured = featured; this.active = true;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getCategory() { return category; }
    public BigDecimal getPrice() { return price; }
    public String getDescription() { return description; }
    public String getImageUrl() { return imageUrl; }
    public String getBadge() { return badge; }
    public boolean isFeatured() { return featured; }
    public boolean isActive() { return active; }
}
