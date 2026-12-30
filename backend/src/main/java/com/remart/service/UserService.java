package com.remart.service;

import com.remart.dto.UpdateUserRequest;
import com.remart.dto.UserResponse;
import com.remart.entity.User;
import com.remart.exception.ResourceNotFoundException;
import com.remart.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public User getAuthenticatedUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Authenticated user not found"));
    }

    @Transactional(readOnly = true)
    public UserResponse getProfile(String email) {
        return AuthService.toResponse(getAuthenticatedUser(email));
    }

    @Transactional
    public UserResponse updateProfile(String email, UpdateUserRequest request) {
        User user = getAuthenticatedUser(email);
        user.setName(request.name().trim());
        user.setPhone(request.phone());
        user.setLocation(request.location());
        return AuthService.toResponse(userRepository.save(user));
    }
}
