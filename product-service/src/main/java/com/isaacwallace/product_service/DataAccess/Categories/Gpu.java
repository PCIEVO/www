package com.isaacwallace.product_service.DataAccess.Categories;

import com.isaacwallace.product_service.DataAccess.Product;
import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "product_gpu")
@Data @NoArgsConstructor
public class Gpu {
    @Id
    private Integer id;

    @MapsId
    @OneToOne @JoinColumn(name = "id")
    private Product product;

    @Column(nullable = false) private String chipset;
    private Integer memorySize;
    private String memoryType;
    private Integer coreClock;
    private Integer boostClock;
    private Integer tdp;
}

