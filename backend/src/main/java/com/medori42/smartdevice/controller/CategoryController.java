package com.medori42.smartdevice.controller;

import com.medori42.smartdevice.model.Category;
import com.medori42.smartdevice.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

/**
 * REST Controller for managing Categories.
 *
 * @author Medori42
 */
@RestController
@RequestMapping("/api/v1/categories")
@CrossOrigin("*")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService categoryService;

    /**
     * Retrieves all Categories.
     *
     * @return a list of all categories
     */
    @GetMapping("/")
    public List<Category> findAll() {
        return categoryService.findAll();
    }

    /**
     * Creates a new Category.
     *
     * @param category the category to create
     * @return the created category
     */
    @PostMapping("/")
    public Category create(@RequestBody Category category) {
        return categoryService.save(category);
    }

    /**
     * Finds a Category by its ID.
     *
     * @param id the ID of the category
     * @return an Optional containing the category
     */
    @GetMapping("/{id}")
    public Optional<Category> findById(@PathVariable Long id) {
        return categoryService.findById(id);
    }

    /**
     * Deletes a Category by its ID.
     *
     * @param id the ID of the category to delete
     */
    @DeleteMapping("/{id}")
    public void deleteById(@PathVariable Long id) {
        categoryService.deleteById(id);
    }

    /**
     * Updates an existing Category.
     *
     * @param id           the ID of the category
     * @param categoryInfo the new information
     */
    @PutMapping("/{id}")
    public void update(@PathVariable Long id, @RequestBody Category categoryInfo) {
        categoryService.update(id, categoryInfo);
    }

}
