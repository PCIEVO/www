package com.isaacwallace.product_service.DataAccess;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.Getter;

import java.util.UUID;

@Embeddable
@Getter
public class ProductIdentifier {
    @Column(name = "productid")
    private String productid;

    public ProductIdentifier() {
        this.productid = UUID.randomUUID().toString();
    }

    public ProductIdentifier(String productid) {
        this.productid = productid;
    }
}
