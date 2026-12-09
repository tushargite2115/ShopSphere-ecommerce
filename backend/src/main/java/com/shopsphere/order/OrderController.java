package com.shopsphere.order;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderService service;
    public OrderController(OrderService service) { this.service = service; }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse create(@Valid @RequestBody OrderRequest request) {
        CustomerOrder order = service.create(request);
        return new OrderResponse(order.getId(), order.getTotal(), order.getStatus(), order.getCreatedAt().toString());
    }

    public record OrderResponse(Long orderId, java.math.BigDecimal total, String status, String createdAt) {}
}
