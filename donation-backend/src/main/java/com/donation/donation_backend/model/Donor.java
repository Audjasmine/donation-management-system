
package com.donation.donation_backend.model;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record Donor(

        Long id,

        @NotBlank(message = "Donor name is required")
        String name,

        @NotBlank(message = "Email is required")
        @Email(message = "Please provide a valid email address")
        String email,

        String phone

) {}
