package com.isaacwallace.product_service.DataAccess.Categories;

import com.isaacwallace.product_service.DataAccess.Product;
import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "product_mouse")
@Data @NoArgsConstructor
public class Mouse {
    @Id
    private Integer id;

    @MapsId
    @OneToOne @JoinColumn(name = "id")
    private Product product;

    private Integer dpi;
    private String sensorType;
    private String connectivity;  // 2.4G / BT / USB
    private Integer buttonCount;
    private Float weight;
}

