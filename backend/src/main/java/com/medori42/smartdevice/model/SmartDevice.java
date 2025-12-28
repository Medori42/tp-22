package com.medori42.smartdevice.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Represents a Smart Device in the home automation system.
 *
 * @author Medori42
 */
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SmartDevice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String description;

    private boolean status;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String photo;

    @ManyToOne
    private Category category;

}
