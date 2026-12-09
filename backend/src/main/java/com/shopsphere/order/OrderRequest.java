package com.shopsphere.order;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.List;

public record OrderRequest(
    @NotBlank @Size(max = 120) String customerName,
    @NotBlank @Email @Size(max = 180) String customerEmail,
    @NotBlank @Size(max = 500) String shippingAddress,
    @NotEmpty @Size(max = 30) List<@Valid OrderItemRequest> items
) {
    public record OrderItemRequest(
        @NotNull @Positive Long productId,
        @NotNull @Min(1) @Max(20) Integer quantity
    ) {}
}
