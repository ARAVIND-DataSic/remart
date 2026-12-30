package com.remart.dto;

import com.remart.entity.ProductCondition;
import com.remart.entity.ProductStatus;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record ProductResponse(
        Long id,
        String title,
        String description,
        BigDecimal price,
        Integer usageMonths,
        String location,
        ProductCondition condition,
        ProductStatus status,
        CategoryResponse category,
        UserResponse seller,
        List<String> images,
        Instant createdAt,
        Instant updatedAt) {
}
