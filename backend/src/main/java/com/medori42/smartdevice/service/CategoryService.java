package com.medori42.smartdevice.service;

import com.medori42.smartdevice.model.Category;
import com.medori42.smartdevice.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.rest.webmvc.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service class for managing Categories.
 *
 * @author Medori42
 */
@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;

    /**
     * Retrieves all Categories.
     *
     * @return a list of all categories
     */
    public List<Category> findAll() {
        return categoryRepository.findAll();
    }

    /**
     * Saves a new Category.
     *
     * @param category the category to save
     * @return the saved category
     */
    public Category save(Category category) {
        return categoryRepository.save(category);
    }

    /**
     * Finds a Category by its ID.
     *
     * @param id the ID of the category
     * @return an Optional containing the category if found
     */
    public Optional<Category> findById(Long id) {
        return categoryRepository.findById(id);
    }

    /**
     * Deletes a Category by its ID.
     *
     * @param id the ID of the category to delete
     */
    public void deleteById(Long id) {
        categoryRepository.deleteById(id);
    }

    /**
     * Updates an existing Category.
     *
     * @param id           the ID of the category to update
     * @param categoryInfo the new information for the category
     */
    public void update(Long id, Category categoryInfo) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id " + id));
        category.setName(categoryInfo.getName());
        categoryRepository.save(category);
    }

}
