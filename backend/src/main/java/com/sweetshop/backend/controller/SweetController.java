package com.sweetshop.backend.controller;

import com.sweetshop.backend.model.Sweet;
import com.sweetshop.backend.repository.SweetRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/sweets")
public class SweetController {

    private final SweetRepository sweetRepository;

    public SweetController(SweetRepository sweetRepository) {
        this.sweetRepository = sweetRepository;
    }

    // 1. GET /api/sweets: View list
    @GetMapping
    public List<Sweet> getAllSweets() {
        return sweetRepository.findAll();
    }

    // 2. GET /api/sweets/search: Search by name or category
    @GetMapping("/search")
    public List<Sweet> searchSweets(@RequestParam String query) {
        return sweetRepository.findByNameContainingIgnoreCaseOrCategoryContainingIgnoreCase(query, query);
    }

    // 3. POST /api/sweets: Add new (Protected - Admin Only)
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Sweet addSweet(@RequestBody Sweet sweet) {
        return sweetRepository.save(sweet);
    }

    // 4. PUT /api/sweets/:id: Update details
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Sweet updateSweet(@PathVariable Long id, @RequestBody Sweet details) {
        Sweet sweet = sweetRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Sweet not found"));

        sweet.setName(details.getName());
        sweet.setCategory(details.getCategory());
        sweet.setPrice(details.getPrice());

        return sweetRepository.save(sweet);
    }

    // 5. DELETE /api/sweets/:id: Delete sweet
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteSweet(@PathVariable Long id) {
        sweetRepository.deleteById(id);
    }

    // 6. POST /api/sweets/:id/purchase: Decrease quantity
    @PostMapping("/{id}/purchase")
    public Sweet purchaseSweet(@PathVariable Long id) {
        Sweet sweet = sweetRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Sweet not found"));

        if (sweet.getQuantity() > 0) {
            sweet.setQuantity(sweet.getQuantity() - 1);
            return sweetRepository.save(sweet);
        } else {
            // FIXED: Throws HTTP 400 Bad Request instead of crashing the server
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Out of Stock");
        }
    }

    // 7. POST /api/sweets/:id/restock: Increase quantity
    @PostMapping("/{id}/restock")
    @PreAuthorize("hasRole('ADMIN')")
    public Sweet restockSweet(@PathVariable Long id, @RequestBody Integer amount) {
        Sweet sweet = sweetRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Sweet not found"));

        sweet.setQuantity(sweet.getQuantity() + amount);
        return sweetRepository.save(sweet);
    }
}