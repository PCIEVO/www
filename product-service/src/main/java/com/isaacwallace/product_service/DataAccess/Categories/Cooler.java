package com.isaacwallace.product_service.DataAccess.Categories;

import com.isaacwallace.product_service.DataAccess.Product;
import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "product_cooler")
@Data @NoArgsConstructor
public class Cooler {
    @Id
    private Integer id;

    @MapsId
    @OneToOne @JoinColumn(name = "id")
    private Product product;

    private String type;      // Air / AIO
    private Integer height;
    private Integer fanCount;
    private Integer fanSize;
    private Float sound;
    private Integer tdp;
}

