package com.isaacwallace.product_service.DataAccess.Categories;

import com.isaacwallace.product_service.DataAccess.Product;
import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "product_hdd")
@Data @NoArgsConstructor
public class Hdd {
    @Id
    private Integer id;

    @MapsId
    @OneToOne @JoinColumn(name = "id")
    private Product product;

    private String form;
    private Integer capacity;
    private Integer rpm;
    private Integer cache;
    private String interface_;
}

