
package com.donation.donation_backend.dto;

public record DonorResponse(
        Long id,
        String name,
        String email,
        String phone
) {}
