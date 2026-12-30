package com.remart.service;

import com.remart.dto.CategoryResponse;
import com.remart.dto.ProductResponse;
import com.remart.dto.UserResponse;
import com.remart.entity.Product;
import com.remart.entity.ProductImage;
import java.util.List;

public final class ProductMapper {
    private ProductMapper() {}

    public static ProductResponse toResponse(Product product) {
        List<String> images = product.getImages().stream().map(ProductImage::getImageUrl).toList();
        var seller = product.getSeller();
        return new ProductResponse(product.getId(), product.getTitle(), product.getDescription(), product.getPrice(),
                product.getUsageMonths(), product.getLocation(), product.getCondition(), product.getStatus(),
                new CategoryResponse(product.getCategory().getId(), product.getCategory().getName()),
                new UserResponse(seller.getId(), seller.getName(), seller.getEmail(), null, seller.getLocation()),
                images, product.getCreatedAt(), product.getUpdatedAt());
    }
}
