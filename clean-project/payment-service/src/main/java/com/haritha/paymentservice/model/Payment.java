package com.haritha.paymentservice.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "payments")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class Payment {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false) private Long orderId;
    @Column(nullable = false) private BigDecimal amount;
    @Builder.Default private String status = "PENDING";
    private String paymentMethod;
    private String transactionId;
    @Builder.Default private LocalDateTime createdAt = LocalDateTime.now();
}
