package com.shopsphere.order;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "customer_orders")
public class CustomerOrder {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 120) private String customerName;
    @Column(nullable = false, length = 180) private String customerEmail;
    @Column(nullable = false, length = 500) private String shippingAddress;
    @Column(nullable = false, precision = 10, scale = 2) private BigDecimal total;
    @Column(nullable = false, length = 40) private String status;
    @Column(nullable = false, columnDefinition = "TEXT") private String itemsJson;
    @Column(nullable = false) private Instant createdAt;

    protected CustomerOrder() {}
    public CustomerOrder(String name, String email, String address, BigDecimal total, String status, String itemsJson) {
        this.customerName = name; this.customerEmail = email; this.shippingAddress = address;
        this.total = total; this.status = status; this.itemsJson = itemsJson; this.createdAt = Instant.now();
    }
    public Long getId() { return id; }
    public String getCustomerName() { return customerName; }
    public String getCustomerEmail() { return customerEmail; }
    public BigDecimal getTotal() { return total; }
    public String getStatus() { return status; }
    public Instant getCreatedAt() { return createdAt; }
}
