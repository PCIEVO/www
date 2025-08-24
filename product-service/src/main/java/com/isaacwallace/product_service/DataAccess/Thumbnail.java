package com.isaacwallace.product_service.DataAccess;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class Thumbnail {
    @Column(nullable = false, length = 1024)
    private String url;

    protected Thumbnail() {}
    public Thumbnail(String url) { this.url = url; }
    public String getUrl() { return url; }
}
