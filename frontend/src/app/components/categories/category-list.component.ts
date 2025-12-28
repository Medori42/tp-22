import { Component, OnInit } from '@angular/core';
import { Category } from "../../services/model/category.model";
import { CategoryService } from "../../services/service/category.service";

/**
 * Component for displaying and managing categories.
 *
 * @author Medori42
 */
@Component({
    selector: 'app-category-list',
    templateUrl: './category-list.component.html'
})
export class CategoryListComponent implements OnInit {
    categories: Category[] = [];
    displaySaveDialog = false;
    displayUpdateDialog = false;

    newCategory: Category = {
        id: 0,
        name: '',
    };
    selectedCategory: Category = { id: 0, name: '' };

    constructor(private categoryService: CategoryService) { }

    ngOnInit(): void {
        this.loadCategories();
    }

    /**
     * Loads all categories from the service.
     */
    loadCategories(): void {
        this.categoryService.findAll().subscribe({
            next: (data) => {
                this.categories = data;
            },
            error: (error) => {
                console.error('Error fetching categories:', error);
            }
        });
    }

    /**
     * Opens the dialog to add a new category.
     */
    openSaveDialog(): void {
        this.displaySaveDialog = true;
    }

    /**
     * Opens the dialog to update a category.
     */
    openUpdateDialog(category: Category): void {
        this.selectedCategory = { ...category };
        this.displayUpdateDialog = true;
    }

    /**
     * Saves the new category.
     */
    saveCategory(): void {
        this.categoryService.saveCategory(this.newCategory).subscribe({
            next: () => {
                this.displaySaveDialog = false;
                this.newCategory = { id: 0, name: '' };
                this.loadCategories();
            },
            error: (error) => {
                console.error('Error saving category:', error);
            }
        });
    }

    /**
     * Deletes a category.
     */
    deleteCategory(id: number): void {
        this.categoryService.deleteCategory(id).subscribe({
            next: () => {
                this.loadCategories();
            },
            error: (error) => {
                console.error('Error deleting category:', error);
            }
        });
    }

    /**
     * Updates an existing category.
     */
    updateCategory(): void {
        this.categoryService.updateCategory(this.selectedCategory.id, { name: this.selectedCategory.name }).subscribe({
            next: () => {
                this.displayUpdateDialog = false;
                this.loadCategories();
            },
            error: (error) => {
                console.error('Error updating category:', error);
            }
        });
    }
}
