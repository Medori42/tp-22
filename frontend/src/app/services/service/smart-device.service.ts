import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { SmartDevice } from "../model/smart-device.model";
import { Category } from "../model/category.model";
import { environment } from "../../../environments/environment";

/**
 * Service to handle operations related to Smart Devices.
 *
 * @author Medori42
 */
@Injectable({
    providedIn: 'root'
})
export class SmartDeviceService {
    private categoryUrl = environment.URL + "v1/categories";
    private deviceUrl = environment.URL + 'v1/smart-devices';

    constructor(private http: HttpClient) { }

    /**
     * Fetches all smart devices.
     */
    findAll(): Observable<SmartDevice[]> {
        return this.http.get<SmartDevice[]>(`${this.deviceUrl}/`);
    }

    /**
     * Fetches all categories.
     */
    getCategories(): Observable<Category[]> {
        return this.http.get<Category[]>(`${this.categoryUrl}/`);
    }

    /**
     * Saves a new smart device.
     */
    saveDevice(device: SmartDevice): Observable<SmartDevice> {
        return this.http.post<SmartDevice>(`${this.deviceUrl}/`, device);
    }

    /**
     * Deletes a smart device by ID.
     */
    deleteDevice(id: number): Observable<void> {
        return this.http.delete<void>(`${this.deviceUrl}/${id}`);
    }

    /**
     * Updates an existing smart device.
     */
    updateDevice(id: any, device: any): Observable<SmartDevice> {
        return this.http.put<SmartDevice>(`${this.deviceUrl}/${id}`, device);
    }

    /**
     * Switches the status of all devices.
     */
    switchStatus(status: boolean): Observable<void> {
        return this.http.get<void>(`${this.deviceUrl}/update/status/${status}`);
    }
}
