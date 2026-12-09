package com.shopsphere.order;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.shopsphere.notification.EmailNotificationService;
import com.shopsphere.product.Product;
import com.shopsphere.product.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.*;

@Service
public class OrderService {
    private final ProductRepository products;
    private final OrderRepository orders;
    private final EmailNotificationService notifications;
    private final ObjectMapper mapper;

    public OrderService(ProductRepository products, OrderRepository orders,
                        EmailNotificationService notifications, ObjectMapper mapper) {
        this.products = products; this.orders = orders;
        this.notifications = notifications; this.mapper = mapper;
    }

    @Transactional
    public CustomerOrder create(OrderRequest request) {
        try {
            BigDecimal total = BigDecimal.ZERO;
            List<Map<String, Object>> lineItems = new ArrayList<>();
            for (OrderRequest.OrderItemRequest item : request.items()) {
                Product product = products.findById(item.productId())
                    .filter(Product::isActive)
                    .orElseThrow(() -> new IllegalArgumentException("A selected product is unavailable."));
                BigDecimal lineTotal = product.getPrice().multiply(BigDecimal.valueOf(item.quantity()));
                total = total.add(lineTotal);
                lineItems.add(Map.of("productId", product.getId(), "name", product.getName(),
                                     "quantity", item.quantity(), "unitPrice", product.getPrice(),
                                     "lineTotal", lineTotal));
            }
            String json = mapper.writeValueAsString(lineItems);
            CustomerOrder order = orders.save(new CustomerOrder(
                request.customerName(), request.customerEmail(), request.shippingAddress(),
                total, "PLACED_DEMO_PAYMENT", json));
            notifications.orderPlaced(order);
            return order;
        } catch (JsonProcessingException ex) {
            throw new IllegalStateException("Could not prepare order details.", ex);
        }
    }
}
