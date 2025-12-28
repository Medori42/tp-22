import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Category } from "../model/category.model";
import { environment } from "../../../environments/environment";

/**
 * Service to handle operations related to Categories.
 *
 * @author Medori42
 */
@Injectable({
    providedIn: 'root'
})
export class CategoryService {
    private apiUrl = environment.URL + 'v1/categories';

    constructor(private http: HttpClient) { }

    /**
     * Fetches all categories.
     */
    findAll(): Observable<Category[]> {
        return this.http.get<Category[]>(`${this.apiUrl}/`);
    }

    /**
     * Saves a new category.
     */
    saveCategory(category: Category): Observable<Category> {
        return this.http.post<Category>(`${this.apiUrl}/`, category);
    }

    /**
     * Deletes a category by ID.
     */
    deleteCategory(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    /**
     * Updates an existing category.
     */
    updateCategory(id: number, updatedCategory: { name: string }): Observable<Category> {
        return this.http.put<Category>(`${this.apiUrl}/${id}`, updatedCategory);
    }
}
