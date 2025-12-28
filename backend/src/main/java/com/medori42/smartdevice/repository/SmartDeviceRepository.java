package com.medori42.smartdevice.repository;

import com.medori42.smartdevice.model.SmartDevice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository for managing SmartDevice entities.
 *
 * @author Medori42
 */
@Repository
public interface SmartDeviceRepository extends JpaRepository<SmartDevice, Long> {
}
