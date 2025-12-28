import { Component, OnInit } from '@angular/core';
import { SmartDeviceService } from '../../services/service/smart-device.service';
import { SmartDevice } from "../../services/model/smart-device.model";
import { Category } from "../../services/model/category.model";
import { MessageService } from 'primeng/api';

/**
 * Component for displaying and managing the list of smart devices.
 *
 * @author Medori42
 */
@Component({
    selector: 'app-smart-device-list',
    templateUrl: './smart-device-list.component.html',
})
export class SmartDeviceListComponent implements OnInit {
    displaySaveDialog = false;
    devices: SmartDevice[] = [];
    categories: Category[] = [];

    newDevice: SmartDevice = new SmartDevice();

    constructor(private smartDeviceService: SmartDeviceService, private messageService: MessageService) { }

    ngOnInit(): void {
        this.findAll();
        this.loadCategories();
    }

    /**
     * Loads all smart devices from the service.
     */
    findAll(): void {
        this.smartDeviceService.findAll().subscribe({
            next: (data) => {
                this.devices = data;
            },
            error: (error) => {
                console.error('Error fetching devices:', error);
            }
        });
    }

    /**
     * Loads all categories for device creation.
     */
    loadCategories(): void {
        this.smartDeviceService.getCategories().subscribe({
            next: (data) => {
                this.categories = data;
                if (data.length > 0) {
                    this.newDevice.category = data[0];
                }
            },
            error: (error) => {
                console.error('Error fetching categories:', error);
            }
        });
    }

    /**
     * Opens the dialog to add a new device.
     */
    openSaveDialog(): void {
        this.displaySaveDialog = true;
    }

    /**
     * Handles file selection for device photo.
     */
    onFileSelect(event: any): void {
        const file = event.files && event.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (typeof reader.result === 'string') {
                    this.newDevice.photo = reader.result;
                }
            };
            reader.readAsDataURL(file);
        }
    }

    /**
     * Saves the new smart device.
     */
    save(): void {
        if (!this.newDevice.category || !this.newDevice.category.id) {
            this.showToast("Please select a category", "warn", "Warning");
            return;
        }

        this.smartDeviceService.saveDevice(this.newDevice).subscribe({
            next: (response) => {
                this.devices.unshift({ ...response });
                this.displaySaveDialog = false;
                this.newDevice = new SmartDevice();
                this.showToast("Device added successfully", "success", "Success");
            },
            error: (error) => {
                this.showToast(error?.error?.message || "Something went wrong", "error", "Error");
            }
        });
    }

    /**
     * Displays a toast notification.
     */
    private showToast(message: string, severity: string, summary: string): void {
        this.messageService.add({ severity: severity, summary: summary, detail: message });
    }

    /**
     * Deletes a smart device.
     */
    delete(id: any): void {
        this.smartDeviceService.deleteDevice(id).subscribe({
            next: () => {
                this.findAll();
                this.showToast("Device deleted", "info", "Info");
            },
            error: (error) => {
                console.error('Error deleting device:', error);
            }
        });
    }

    /**
     * Updates a smart device status.
     */
    update(device: SmartDevice): void {
        const updateInfo: { id?: number; status?: boolean } = {
            id: device.id,
            status: device.status,
        };
        this.smartDeviceService.updateDevice(device.id, updateInfo).subscribe({
            next: (response) => {
                console.log('Update success:', response);
            },
            error: (error) => {
                console.error('Update error:', error);
            }
        });
    }

    /**
     * Switches status for all devices.
     */
    switchAll(status: boolean): void {
        this.smartDeviceService.switchStatus(status).subscribe({
            next: () => {
                this.findAll();
            },
            error: (error) => {
                console.error('Switch All error:', error);
            }
        });
    }

    /**
     * Helper to compare objects by ID.
     */
    compareWithIds(o1: any, o2: any): boolean {
        return o1 && o2 ? o1.id === o2.id : o1 === o2;
    }
}
