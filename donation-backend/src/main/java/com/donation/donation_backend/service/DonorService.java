
package com.donation.donation_backend.service;

import com.donation.donation_backend.model.Donor;
import com.donation.donation_backend.exception.DonorNotFoundException;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class DonorService {

    private final List<Donor> donors = new ArrayList<>(List.of(
        new Donor(1L, "John Banda", "john@gmail.com", "0771234567"),
        new Donor(2L, "Mary Moyo", "mary@gmail.com", "0777654321"),
        new Donor(3L, "Peter Dube", "peter@gmail.com", "0712345678")
    ));

    private final AtomicLong nextId = new AtomicLong(4);

    public List<Donor> getAllDonors() {
        return donors;
    }

    public Donor getDonorById(Long id) {
        return donors.stream()
                .filter(donor -> donor.id().equals(id))
                .findFirst()
                .orElseThrow(() -> new DonorNotFoundException(
                        "Donor with ID " + id + " not found"
                ));
    }

    public Donor createDonor(Donor donor) {
        Donor newDonor = new Donor(
                nextId.getAndIncrement(),
                donor.name(),
                donor.email(),
                donor.phone()
        );

        donors.add(newDonor);
        return newDonor;
    }

    public Donor updateDonor(Long id, Donor updatedDonor) {
        for (int i = 0; i < donors.size(); i++) {
            if (donors.get(i).id().equals(id)) {
                Donor donor = new Donor(
                        id,
                        updatedDonor.name(),
                        updatedDonor.email(),
                        updatedDonor.phone()
                );

                donors.set(i, donor);
                return donor;
            }
        }

        throw new DonorNotFoundException(
                "Donor with ID " + id + " not found"
        );
    }

    public void deleteDonor(Long id) {
        boolean removed = donors.removeIf(
                donor -> donor.id().equals(id)
        );

        if (!removed) {
            throw new DonorNotFoundException(
                    "Donor with ID " + id + " not found"
            );
        }
    }
}
