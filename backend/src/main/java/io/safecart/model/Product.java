package io.safecart.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "products")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {
    @Id
    private String id;

    @Column(name = "category_id")
    private String categoryId;

    private String name;
    private String description;
    private BigDecimal price;

    @Column(name = "original_price")
    private BigDecimal originalPrice;

    private Integer stock;
    private String unit;
    private Double rating;

    @Column(name = "review_count")
    private Integer reviewCount;

    @Column(name = "image_url")
    private String imageUrl;

    @Column(name = "is_trending")
    private Boolean isTrending;

    @Column(name = "is_offer")
    private Boolean isOffer;

    @Column(name = "created_at")
    private LocalDateTime createdAt;
}
