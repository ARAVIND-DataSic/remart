package com.remart.controller;

import com.remart.dto.ApiResponse;
import com.remart.dto.ProductResponse;
import com.remart.service.WishlistService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {
    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<ProductResponse>>> get(Principal principal) {
        return ResponseEntity.ok(ApiResponse.ok(wishlistService.getWishlist(principal.getName())));
    }

    @PostMapping("/{productId}")
    public ResponseEntity<ApiResponse<Void>> add(Principal principal, @PathVariable Long productId) {
        wishlistService.add(principal.getName(), productId);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok("Added to wishlist", null));
    }

    @DeleteMapping("/{productId}")
    public ResponseEntity<ApiResponse<Void>> remove(Principal principal, @PathVariable Long productId) {
        wishlistService.remove(principal.getName(), productId);
        return ResponseEntity.ok(ApiResponse.ok("Removed from wishlist", null));
    }
}
