package com.remart.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateUserRequest(
        @NotBlank @Size(max = 100) String name,
        @Size(max = 30) String phone,
        @Size(max = 255) String location) {
}
