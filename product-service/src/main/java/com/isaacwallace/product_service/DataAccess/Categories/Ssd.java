package com.isaacwallace.product_service.DataAccess.Categories;

import com.isaacwallace.product_service.DataAccess.Product;
import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "product_ssd")
@Data @NoArgsConstructor
public class Ssd {
    @Id
    private Integer id;

    @MapsId
    @OneToOne @JoinColumn(name = "id")
    private Product product;

    private String form;
    private String interface_;
    private String generation;
    private Integer capacity;
    private Integer readSpeed;
    private Integer writeSpeed;
}

