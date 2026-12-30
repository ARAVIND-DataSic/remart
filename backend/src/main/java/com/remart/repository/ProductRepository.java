package com.remart.repository;

import com.remart.entity.Product;
import com.remart.entity.ProductStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long>, JpaSpecificationExecutor<Product> {
    List<Product> findBySellerIdAndStatusOrderByCreatedAtDesc(Long sellerId, ProductStatus status);
    List<Product> findBySellerIdOrderByCreatedAtDesc(Long sellerId);
}
