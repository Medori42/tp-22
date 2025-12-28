package com.medori42.smartdevice.repository;

import com.medori42.smartdevice.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository for managing Category entities.
 *
 * @author Medori42
 */
@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
}
