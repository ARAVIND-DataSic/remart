package com.remart.service;

import com.remart.entity.*;
import com.remart.exception.ForbiddenException;
import com.remart.repository.CategoryRepository;
import com.remart.repository.ProductRepository;
import org.junit.jupiter.api.Test;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.*;

class ProductServiceTest {
    @Test
    void rejectsDeleteByNonOwner() {
        var products = mock(ProductRepository.class);
        var categories = mock(CategoryRepository.class);
        var users = mock(UserService.class);
        var images = mock(ImageStorageService.class);

        var owner = new User(); owner.setId(1L);
        var stranger = new User(); stranger.setId(2L);
        var product = new Product(); product.setId(10L); product.setSeller(owner);

        when(users.getAuthenticatedUser("stranger@example.com")).thenReturn(stranger);
        when(products.findById(10L)).thenReturn(Optional.of(product));

        var service = new ProductService(products, categories, users, images);
        assertThrows(ForbiddenException.class,
                () -> service.delete("stranger@example.com", 10L));
    }
}
