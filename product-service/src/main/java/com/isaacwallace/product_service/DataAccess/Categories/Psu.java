package com.isaacwallace.product_service.DataAccess.Categories;

import com.isaacwallace.product_service.DataAccess.Product;
import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "product_psu")
@Data @NoArgsConstructor
public class Psu {
    @Id
    private Integer id;

    @MapsId
    @OneToOne @JoinColumn(name = "id")
    private Product product;

    private Integer wattage;
    private String efficiency;
    private Boolean modular;
    private String formFactor;
}

