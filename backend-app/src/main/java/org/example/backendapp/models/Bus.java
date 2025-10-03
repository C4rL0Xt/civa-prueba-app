package org.example.backendapp.models;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Data
@Entity
@Table(name = "buses")
public class Bus {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "bus_id")
    private Long busId;

    @Column(name = "numero_bus")
    private Long numeroBus;

    private String placa;

    @Column(name = "fecha_creacion")
    private LocalDate fechaCreacion;

    private String caracteristicas;

    @ManyToOne
    @JoinColumn(name = "marca_id", nullable = false)
    private Marca marca;

    @Column(name = "is_active")
    private boolean isActive;

}
