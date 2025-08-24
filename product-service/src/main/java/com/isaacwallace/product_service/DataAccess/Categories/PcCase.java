package com.isaacwallace.product_service.DataAccess.Categories;

import com.isaacwallace.product_service.DataAccess.Product;
import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "product_case")
@Data @NoArgsConstructor
public class PcCase {
    @Id
    private Integer id;

    @MapsId
    @OneToOne @JoinColumn(name = "id")
    private Product product;

    private String formFactor;
    private Integer maxGpuLength;
    private Integer maxPsuLength;
    private Integer driveBays35;
    private Integer driveBays25;
    private Integer includedFans;
}

