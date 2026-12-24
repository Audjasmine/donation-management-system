
package com.donation.donation_backend.controller;

import com.donation.donation_backend.dto.DonorRequest;
import com.donation.donation_backend.dto.DonorResponse;
import com.donation.donation_backend.model.Donor;
import com.donation.donation_backend.service.DonorService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/donors")
public class DonorController {

    private final DonorService donorService;

    public DonorController(DonorService donorService) {
        this.donorService = donorService;
    }

    // GET all donors
    @GetMapping
    public List<DonorResponse> getAllDonors() {
        return donorService.getAllDonors()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // GET donor by ID
    @GetMapping("/{id}")
    public DonorResponse getDonorById(@PathVariable Long id) {
        Donor donor = donorService.getDonorById(id);

        return convertToResponse(donor);
    }

    // CREATE donor
    @PostMapping
    public ResponseEntity<DonorResponse> createDonor(
            @Valid @RequestBody DonorRequest request) {

        Donor donor = new Donor(
                null,
                request.name(),
                request.email(),
                request.phone()
        );

        Donor createdDonor = donorService.createDonor(donor);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(convertToResponse(createdDonor));
    }

    // UPDATE donor
    @PutMapping("/{id}")
    public ResponseEntity<DonorResponse> updateDonor(
            @PathVariable Long id,
            @Valid @RequestBody DonorRequest request) {

        Donor updatedDonor = new Donor(
                id,
                request.name(),
                request.email(),
                request.phone()
        );

        Donor donor = donorService.updateDonor(id, updatedDonor);

        return ResponseEntity.ok(convertToResponse(donor));
    }

    // DELETE donor
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDonor(@PathVariable Long id) {

        donorService.deleteDonor(id);

        return ResponseEntity.noContent().build();
    }

    // Convert Donor model into DonorResponse DTO
    private DonorResponse convertToResponse(Donor donor) {
        return new DonorResponse(
                donor.id(),
                donor.name(),
                donor.email(),
                donor.phone()
        );
    }
}
