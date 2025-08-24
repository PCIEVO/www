package com.isaacwallace.product_service.DataAccess;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class Specification {
    @Column(nullable = false) private String field;
    @Column(nullable = false) private String value;
    @Column
    private String unit;

    protected Specification() {}
    public Specification(String field, String value, String unit) {
        this.field = field; this.value = value; this.unit = unit;
    }
}
