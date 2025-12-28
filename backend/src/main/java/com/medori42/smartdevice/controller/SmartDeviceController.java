package com.medori42.smartdevice.controller;

import com.medori42.smartdevice.model.SmartDevice;
import com.medori42.smartdevice.service.SmartDeviceService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

/**
 * REST Controller for managing Smart Devices.
 *
 * @author Medori42
 */
@RestController
@RequestMapping("/api/v1/smart-devices")
@CrossOrigin("*")
@RequiredArgsConstructor
public class SmartDeviceController {

    private final SmartDeviceService smartDeviceService;

    /**
     * Creates a new Smart Device.
     *
     * @param smartDevice the smart device to create
     * @return the created smart device
     */
    @PostMapping("/")
    public SmartDevice create(@RequestBody SmartDevice smartDevice) {
        return smartDeviceService.save(smartDevice);
    }

    /**
     * Finds a Smart Device by its ID.
     *
     * @param id the ID of the smart device
     * @return an Optional containing the smart device
     */
    @GetMapping("/{id}")
    public Optional<SmartDevice> findById(@PathVariable Long id) {
        return smartDeviceService.findById(id);
    }

    /**
     * Deletes a Smart Device by its ID.
     *
     * @param id the ID of the smart device to delete
     */
    @DeleteMapping("/{id}")
    public void deleteById(@PathVariable Long id) {
        smartDeviceService.deleteById(id);
    }

    /**
     * Retrieves all Smart Devices.
     *
     * @return a list of all smart devices
     */
    @GetMapping("/")
    public List<SmartDevice> findAll() {
        return smartDeviceService.findAll();
    }

    /**
     * Updates an existing Smart Device.
     *
     * @param id      the ID of the smart device
     * @param appInfo the new information
     */
    @PutMapping("/{id}")
    public void update(@PathVariable Long id, @RequestBody SmartDevice appInfo) {
        smartDeviceService.update(id, appInfo);
    }

    /**
     * Updates the status of all Smart Devices.
     *
     * @param status the new status
     */
    @GetMapping("/update/status/{status}")
    public void updateAllStatus(@PathVariable boolean status) {
        smartDeviceService.updateAll(status);
    }

}
