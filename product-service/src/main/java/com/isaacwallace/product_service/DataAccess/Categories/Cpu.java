package com.isaacwallace.product_service.DataAccess.Categories;

import com.isaacwallace.product_service.DataAccess.Product;
import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "product_cpu")
@Data @NoArgsConstructor
public class Cpu {
    @Id
    private Integer id; // same as products.id

    @MapsId
    @OneToOne @JoinColumn(name = "id")
    private Product product;

    @Column(nullable = false) private String socket;
    @Column(nullable = false) private Integer cores;
    @Column(nullable = false) private Integer threads;
    @Column(name = "base_clock") private Float baseClock;
    @Column(name = "boost_clock") private Float boostClock;
    private Integer tdp;
}
