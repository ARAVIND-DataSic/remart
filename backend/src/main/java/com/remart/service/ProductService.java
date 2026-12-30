package com.remart.service;

import com.remart.dto.*;
import com.remart.entity.*;
import com.remart.exception.ForbiddenException;
import com.remart.exception.ResourceNotFoundException;
import com.remart.repository.CategoryRepository;
import com.remart.repository.ProductRepository;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final UserService userService;
    private final ImageStorageService imageStorageService;

    public ProductService(ProductRepository productRepository, CategoryRepository categoryRepository,
                          UserService userService, ImageStorageService imageStorageService) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.userService = userService;
        this.imageStorageService = imageStorageService;
    }

    @Transactional
    public ProductResponse create(String email, ProductRequest request, List<MultipartFile> images) {
        imageStorageService.validateCount(images, 1, 5);
        User seller = userService.getAuthenticatedUser(email);
        Category category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        Product product = new Product();
        apply(product, request, category);
        product.setSeller(seller);
        product.setStatus(ProductStatus.AVAILABLE);

        List<String> storedUrls = new ArrayList<>();
        try {
            for (MultipartFile image : images) {
                String url = imageStorageService.store(image);
                storedUrls.add(url);
                ProductImage entity = new ProductImage();
                entity.setProduct(product);
                entity.setImageUrl(url);
                product.getImages().add(entity);
            }
            return toResponse(productRepository.save(product));
        } catch (RuntimeException ex) {
            storedUrls.forEach(imageStorageService::delete);
            throw ex;
        }
    }

    @Transactional(readOnly = true)
    public PageResponse<ProductResponse> search(String search, Long categoryId, BigDecimal minPrice,
                                                  BigDecimal maxPrice, String location, ProductCondition condition,
                                                  int page, int size, String sort) {
        if (size < 1 || size > 100) size = 20;
        if (page < 0) page = 0;
        Sort springSort = parseSort(sort);
        Specification<Product> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            predicates.add(cb.equal(root.get("status"), ProductStatus.AVAILABLE));
            if (search != null && !search.isBlank()) {
                String pattern = "%" + search.trim().toLowerCase() + "%";
                predicates.add(cb.or(cb.like(cb.lower(root.get("title")), pattern), cb.like(cb.lower(root.get("description")), pattern)));
            }
            if (categoryId != null) predicates.add(cb.equal(root.get("category").get("id"), categoryId));
            if (minPrice != null) predicates.add(cb.greaterThanOrEqualTo(root.get("price"), minPrice));
            if (maxPrice != null) predicates.add(cb.lessThanOrEqualTo(root.get("price"), maxPrice));
            if (location != null && !location.isBlank()) predicates.add(cb.like(cb.lower(root.get("location")), "%" + location.trim().toLowerCase() + "%"));
            if (condition != null) predicates.add(cb.equal(root.get("condition"), condition));
            return cb.and(predicates.toArray(Predicate[]::new));
        };
        Page<Product> result = productRepository.findAll(spec, PageRequest.of(page, size, springSort));
        return new PageResponse<>(result.map(this::toResponse).getContent(), page, size, result.getTotalElements(), result.getTotalPages());
    }

    @Transactional(readOnly = true)
    public ProductResponse getById(Long id) {
        return toResponse(findProduct(id));
    }

    @Transactional
    public ProductResponse update(String email, Long id, ProductRequest request, List<MultipartFile> images) {
        User owner = userService.getAuthenticatedUser(email);
        Product product = findProduct(id);
        requireOwner(owner, product);
        imageStorageService.validateCount(images == null ? List.of() : images, 0, 5);

        Category category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
        apply(product, request, category);

        if (images != null && !images.isEmpty()) {
            List<String> oldUrls = product.getImages().stream().map(ProductImage::getImageUrl).toList();
            List<String> storedUrls = new ArrayList<>();
            try {
                product.getImages().clear();
                for (MultipartFile image : images) {
                    String url = imageStorageService.store(image);
                    storedUrls.add(url);
                    ProductImage entity = new ProductImage();
                    entity.setProduct(product);
                    entity.setImageUrl(url);
                    product.getImages().add(entity);
                }
                Product saved = productRepository.save(product);
                oldUrls.forEach(imageStorageService::delete);
                return toResponse(saved);
            } catch (RuntimeException ex) {
                storedUrls.forEach(imageStorageService::delete);
                throw ex;
            }
        }
        return toResponse(productRepository.save(product));
    }

    @Transactional
    public void delete(String email, Long id) {
        User owner = userService.getAuthenticatedUser(email);
        Product product = findProduct(id);
        requireOwner(owner, product);
        List<String> urls = product.getImages().stream().map(ProductImage::getImageUrl).toList();
        productRepository.delete(product);
        urls.forEach(imageStorageService::delete);
    }

    @Transactional
    public ProductResponse markSold(String email, Long id) {
        User owner = userService.getAuthenticatedUser(email);
        Product product = findProduct(id);
        requireOwner(owner, product);
        product.setStatus(ProductStatus.SOLD);
        product.setUpdatedAt(Instant.now());
        return toResponse(productRepository.save(product));
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> getMyProducts(String email) {
        User owner = userService.getAuthenticatedUser(email);
        return productRepository.findBySellerIdOrderByCreatedAtDesc(owner.getId()).stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public SellerContactResponse getSellerContact(String email, Long id) {
        userService.getAuthenticatedUser(email);
        Product product = findProduct(id);
        User seller = product.getSeller();
        return new SellerContactResponse(seller.getId(), seller.getName(), seller.getPhone(), seller.getEmail());
    }

    private Product findProduct(Long id) {
        return productRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Product not found"));
    }

    private void requireOwner(User owner, Product product) {
        if (!product.getSeller().getId().equals(owner.getId())) {
            throw new ForbiddenException("Only the product owner can modify this product");
        }
    }

    private void apply(Product product, ProductRequest request, Category category) {
        if (request.price().compareTo(BigDecimal.ZERO) <= 0) throw new IllegalArgumentException("Price must be greater than zero");
        if (request.usageMonths() < 0) throw new IllegalArgumentException("Usage months must be zero or greater");
        product.setTitle(request.title().trim());
        product.setDescription(request.description().trim());
        product.setPrice(request.price());
        product.setUsageMonths(request.usageMonths());
        product.setLocation(request.location());
        product.setCondition(request.condition());
        product.setCategory(category);
        product.setUpdatedAt(Instant.now());
    }

    private Sort parseSort(String sort) {
        if (sort == null || sort.isBlank()) return Sort.by(Sort.Direction.DESC, "createdAt");
        String[] parts = sort.split(",", 2);
        String field = switch (parts[0].trim()) {
            case "title", "price", "createdAt", "updatedAt", "usageMonths", "location" -> parts[0].trim();
            default -> "createdAt";
        };
        Sort.Direction direction = parts.length > 1 && "asc".equalsIgnoreCase(parts[1].trim())
                ? Sort.Direction.ASC : Sort.Direction.DESC;
        return Sort.by(direction, field);
    }

    private ProductResponse toResponse(Product product) {
        List<String> images = product.getImages().stream().map(ProductImage::getImageUrl).toList();
        User seller = product.getSeller();
        return new ProductResponse(product.getId(), product.getTitle(), product.getDescription(), product.getPrice(),
                product.getUsageMonths(), product.getLocation(), product.getCondition(), product.getStatus(),
                new CategoryResponse(product.getCategory().getId(), product.getCategory().getName()),
                new UserResponse(seller.getId(), seller.getName(), seller.getEmail(), null, seller.getLocation()),
                images, product.getCreatedAt(), product.getUpdatedAt());
    }
}
