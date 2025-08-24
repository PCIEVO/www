package com.isaacwallace.product_service.DataAccess;

import com.isaacwallace.product_service.DataAccess.Categories.*;
import jakarta.persistence.*;
import lombok.*;
import java.util.*;

@Entity
@Table(name = "products",
        indexes = {
                @Index(name = "idx_products_uuid", columnList = "product_uuid", unique = true),
                @Index(name = "idx_products_upc", columnList = "upc")
        })
@Data @NoArgsConstructor
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Embedded
    private ProductIdentifier productIdentifier;

    @Column(length = 64)
    private String upc;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String brand;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 32)
    private Category category;

    @Column(columnDefinition = "text")
    private String description;

    @ElementCollection
    @CollectionTable(name = "product_thumbnails", joinColumns = @JoinColumn(name = "product_id"))
    private List<Thumbnail> thumbnails = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "product_specs", joinColumns = @JoinColumn(name = "product_id"))
    private List<Specification> specs = new ArrayList<>();

    @Column(nullable = false)
    private boolean active = true;

    //-- Each Product Category --\\

    @OneToOne(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private Cpu cpu;

    @OneToOne(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private Gpu gpu;

    @OneToOne(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private Motherboard motherboard;

    @OneToOne(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private Ssd ssd;

    @OneToOne(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private Hdd hdd;

    @OneToOne(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private Ram ram;

    @OneToOne(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private Psu psu;

    @OneToOne(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private PcCase pcCase;

    @OneToOne(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private Cooler cooler;

    @OneToOne(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private Keyboard keyboard;

    @OneToOne(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private Mouse mouse;

    public void attachCpu(Cpu cpu)         { this.cpu = cpu; if (cpu != null) cpu.setProduct(this); }
    public void attachGpu(Gpu gpu)         { this.gpu = gpu; if (gpu != null) gpu.setProduct(this); }
    public void attachMotherboard(Motherboard m) { this.motherboard = m; if (m != null) m.setProduct(this); }
    public void attachSsd(Ssd s)           { this.ssd = s; if (s != null) s.setProduct(this); }
    public void attachHdd(Hdd h)           { this.hdd = h; if (h != null) h.setProduct(this); }
    public void attachRam(Ram r)           { this.ram = r; if (r != null) r.setProduct(this); }
    public void attachPsu(Psu p)           { this.psu = p; if (p != null) p.setProduct(this); }
    public void attachPcCase(PcCase c)     { this.pcCase = c; if (c != null) c.setProduct(this); }
    public void attachCooler(Cooler c)     { this.cooler = c; if (c != null) c.setProduct(this); }
    public void attachKeyboard(Keyboard k) { this.keyboard = k; if (k != null) k.setProduct(this); }
    public void attachMouse(Mouse m)       { this.mouse = m; if (m != null) m.setProduct(this); }
}
