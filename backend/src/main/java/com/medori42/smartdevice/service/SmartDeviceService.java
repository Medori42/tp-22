package com.medori42.smartdevice.service;

import com.medori42.smartdevice.model.Category;
import com.medori42.smartdevice.model.SmartDevice;
import com.medori42.smartdevice.repository.CategoryRepository;
import com.medori42.smartdevice.repository.SmartDeviceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.rest.webmvc.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service class for managing Smart Devices.
 *
 * @author Medori42
 */
@Service
@RequiredArgsConstructor
public class SmartDeviceService {

    private final SmartDeviceRepository smartDeviceRepository;
    private final CategoryRepository categoryRepository;

    /**
     * Saves a new Smart Device.
     *
     * @param smartDevice the smart device to save
     * @return the saved smart device
     */
    public SmartDevice save(SmartDevice smartDevice) {
        Optional<Category> category = categoryRepository.findById(smartDevice.getCategory().getId());
        if (category.isEmpty()) {
            throw new RuntimeException("Category not found.");
        }
        smartDevice.setCategory(category.get());
        return smartDeviceRepository.save(smartDevice);
    }

    /**
     * Finds a Smart Device by its ID.
     *
     * @param id the ID of the smart device
     * @return an Optional containing the smart device if found
     */
    public Optional<SmartDevice> findById(Long id) {
        return smartDeviceRepository.findById(id);
    }

    /**
     * Deletes a Smart Device by its ID.
     *
     * @param id the ID of the smart device to delete
     */
    public void deleteById(Long id) {
        smartDeviceRepository.deleteById(id);
    }

    /**
     * Retrieves all Smart Devices.
     *
     * @return a list of all smart devices
     */
    public List<SmartDevice> findAll() {
        return smartDeviceRepository.findAll();
    }

    /**
     * Updates an existing Smart Device.
     *
     * @param id         the ID of the smart device to update
     * @param deviceInfo the new information for the smart device
     */
    public void update(Long id, SmartDevice deviceInfo) {
        SmartDevice smartDevice = smartDeviceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Device not found with id " + id));
        smartDevice.setStatus(deviceInfo.isStatus());
        smartDeviceRepository.save(smartDevice);
    }

    /**
     * Updates the status of all Smart Devices.
     *
     * @param status the new status to set
     */
    public void updateAll(boolean status) {
        List<SmartDevice> smartDevices = smartDeviceRepository.findAll();
        smartDevices.forEach(device -> device.setStatus(status));
        smartDeviceRepository.saveAll(smartDevices);
    }
}
