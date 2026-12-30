package com.remart.controller;

import com.remart.dto.*;
import com.remart.entity.ProductCondition;
import com.remart.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.math.BigDecimal;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<ProductResponse>> create(Principal principal,
            @Valid @RequestPart("product") ProductRequest product,
            @RequestPart(value = "images", required = false) List<MultipartFile> images) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Product created", productService.create(principal.getName(), product, images)));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<ProductResponse>>> search(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) ProductCondition condition,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt,desc") String sort) {
        return ResponseEntity.ok(ApiResponse.ok(productService.search(search, categoryId, minPrice, maxPrice,
                location, condition, page, size, sort)));
    }

    @GetMapping("/mine")
    public ResponseEntity<ApiResponse<List<ProductResponse>>> mine(Principal principal) {
        return ResponseEntity.ok(ApiResponse.ok(productService.getMyProducts(principal.getName())));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ProductResponse>> get(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(productService.getById(id)));
    }

    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<ProductResponse>> update(Principal principal, @PathVariable Long id,
            @Valid @RequestPart("product") ProductRequest product,
            @RequestPart(value = "images", required = false) List<MultipartFile> images) {
        return ResponseEntity.ok(ApiResponse.ok("Product updated", productService.update(principal.getName(), id, product, images)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(Principal principal, @PathVariable Long id) {
        productService.delete(principal.getName(), id);
        return ResponseEntity.ok(ApiResponse.ok("Product deleted", null));
    }

    @PatchMapping("/{id}/sold")
    public ResponseEntity<ApiResponse<ProductResponse>> markSold(Principal principal, @PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok("Product marked as sold", productService.markSold(principal.getName(), id)));
    }

    @PutMapping("/{id}/sold")
    public ResponseEntity<ApiResponse<ProductResponse>> markSoldAlias(Principal principal, @PathVariable Long id) {
        return markSold(principal, id);
    }

    @GetMapping("/{id}/contact")
    public ResponseEntity<ApiResponse<SellerContactResponse>> contact(Principal principal, @PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(productService.getSellerContact(principal.getName(), id)));
    }
}
