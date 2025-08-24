package com.isaacwallace.product_service.DataAccess.Categories;

import com.isaacwallace.product_service.DataAccess.Product;
import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "product_ram")
@Data @NoArgsConstructor
public class Ram {
    @Id
    private Integer id;

    @MapsId
    @OneToOne @JoinColumn(name = "id")
    private Product product;

    private String type;
    private Integer capacity;
    private Integer modules;
    private Integer speed;
    private Integer casLatency;
}

