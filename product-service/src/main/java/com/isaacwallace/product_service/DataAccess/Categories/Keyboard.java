package com.isaacwallace.product_service.DataAccess.Categories;

import com.isaacwallace.product_service.DataAccess.Product;
import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "product_keyboard")
@Data @NoArgsConstructor
public class Keyboard {
    @Id
    private Integer id;

    @MapsId
    @OneToOne @JoinColumn(name = "id")
    private Product product;

    private String layout;        // ANSI/ISO
    private String switchType;    // MX, optical, etc.
    private String connectivity;  // BT/2.4G/USB-C
    private Integer keyCount;
    private Boolean backlight;
}

