package com.donation.donation_backend.model;

public record Donor(
    Long id,
    String name,
    String email,
    String phone
) {
}
