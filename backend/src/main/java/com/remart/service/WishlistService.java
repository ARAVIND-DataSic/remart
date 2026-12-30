package com.remart.service;

import com.remart.dto.ProductResponse;
import com.remart.entity.Product;
import com.remart.entity.Wishlist;
import com.remart.exception.DuplicateWishlistException;
import com.remart.exception.ResourceNotFoundException;
import com.remart.repository.ProductRepository;
import com.remart.repository.WishlistRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class WishlistService {
    private final WishlistRepository wishlistRepository;
    private final ProductRepository productRepository;
    private final UserService userService;

    public WishlistService(WishlistRepository wishlistRepository, ProductRepository productRepository, UserService userService) {
        this.wishlistRepository = wishlistRepository;
        this.productRepository = productRepository;
        this.userService = userService;
    }

    @Transactional
    public void add(String email, Long productId) {
        var user = userService.getAuthenticatedUser(email);
        if (wishlistRepository.existsByUserIdAndProductId(user.getId(), productId)) {
            throw new DuplicateWishlistException("Product is already in wishlist");
        }
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
        Wishlist wishlist = new Wishlist();
        wishlist.setUser(user);
        wishlist.setProduct(product);
        wishlistRepository.save(wishlist);
    }

    @Transactional
    public void remove(String email, Long productId) {
        var user = userService.getAuthenticatedUser(email);
        Wishlist wishlist = wishlistRepository.findByUserIdAndProductId(user.getId(), productId)
                .orElseThrow(() -> new ResourceNotFoundException("Wishlist item not found"));
        wishlistRepository.delete(wishlist);
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> getWishlist(String email) {
        var user = userService.getAuthenticatedUser(email);
        // Reuse response mapping from ProductService via controller DTO construction if needed.
        return wishlistRepository.findAllByUserIdWithProduct(user.getId()).stream()
                .map(w -> w.getProduct())
                .map(ProductMapper::toResponse)
                .toList();
    }
}
