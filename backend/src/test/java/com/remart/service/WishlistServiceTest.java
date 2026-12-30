package com.remart.service;

import com.remart.entity.User;
import com.remart.exception.DuplicateWishlistException;
import com.remart.repository.ProductRepository;
import com.remart.repository.WishlistRepository;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.*;

class WishlistServiceTest {
    @Test
    void rejectsDuplicateProduct() {
        var wishlists = mock(WishlistRepository.class);
        var products = mock(ProductRepository.class);
        var users = mock(UserService.class);
        var user = new User();
        user.setId(7L);
        when(users.getAuthenticatedUser("seller@example.com")).thenReturn(user);
        when(wishlists.existsByUserIdAndProductId(7L, 10L)).thenReturn(true);
        var service = new WishlistService(wishlists, products, users);
        assertThrows(DuplicateWishlistException.class,
                () -> service.add("seller@example.com", 10L));
    }
}
