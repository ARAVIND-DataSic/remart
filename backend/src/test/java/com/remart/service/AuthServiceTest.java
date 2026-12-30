package com.remart.service;

import com.remart.dto.LoginRequest;
import com.remart.dto.RegisterRequest;
import com.remart.entity.User;
import com.remart.exception.DuplicateEmailException;
import com.remart.exception.InvalidCredentialsException;
import com.remart.repository.UserRepository;
import com.remart.security.JwtService;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class AuthServiceTest {
    @Test
    void registrationRejectsDuplicateEmail() {
        var users = mock(UserRepository.class);
        var encoder = mock(PasswordEncoder.class);
        var jwt = mock(JwtService.class);
        when(users.existsByEmail("user@example.com")).thenReturn(true);
        var service = new AuthService(users, encoder, jwt);
        assertThrows(DuplicateEmailException.class, () -> service.register(
                new RegisterRequest("User", "user@example.com", "password123", null, null)));
    }

    @Test
    void loginRejectsWrongPassword() {
        var users = mock(UserRepository.class);
        var encoder = mock(PasswordEncoder.class);
        var jwt = mock(JwtService.class);
        var user = new User();
        user.setEmail("user@example.com");
        user.setPasswordHash("encoded");
        when(users.findByEmail("user@example.com")).thenReturn(Optional.of(user));
        when(encoder.matches("wrong", "encoded")).thenReturn(false);
        var service = new AuthService(users, encoder, jwt);
        assertThrows(InvalidCredentialsException.class,
                () -> service.login(new LoginRequest("user@example.com", "wrong")));
    }
}
