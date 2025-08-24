package com.isaacwallace.product_service.DataAccess.Categories;

import com.isaacwallace.product_service.DataAccess.Product;
import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "product_motherboard")
@Data @NoArgsConstructor
public class Motherboard {
    @Id
    private Integer id;

    @MapsId
    @OneToOne @JoinColumn(name = "id")
    private Product product;

    private String socket;
    private String chipset;
    private String formFactor;
    private String memoryType;
    private Integer memorySlots;
    private Integer memoryMax;
    private Integer m2Slots;
    private Integer sataSlots;
}
