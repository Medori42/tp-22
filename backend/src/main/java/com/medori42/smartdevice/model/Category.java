package com.medori42.smartdevice.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

/**
 * Represents a Category of Smart Devices.
 *
 * @author Medori42
 */
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @OneToMany(targetEntity = SmartDevice.class, mappedBy = "category", fetch = FetchType.EAGER)
    @JsonIgnoreProperties({ "category" })
    private List<SmartDevice> smartDevices;
}
