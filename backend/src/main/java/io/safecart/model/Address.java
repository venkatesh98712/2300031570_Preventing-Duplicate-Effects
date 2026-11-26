package io.safecart.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "addresses")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Address {
    @Id
    private String id;

    @Column(name = "user_id")
    private String userId;

    private String title;

    @Column(name = "recipient_name")
    private String recipientName;

    private String phone;

    @Column(name = "street_address")
    private String streetAddress;

    private String city;
    private String state;
    private String pincode;

    @Column(name = "is_default")
    private Boolean isDefault;

    @Column(name = "created_at")
    private LocalDateTime createdAt;
}
