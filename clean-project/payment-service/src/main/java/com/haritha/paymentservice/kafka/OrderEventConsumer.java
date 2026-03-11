package com.haritha.paymentservice.kafka;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.haritha.paymentservice.model.Payment;
import com.haritha.paymentservice.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.util.UUID;

/**
 * Kafka Consumer — listens for order events and processes payments automatically
 * Consumes from: order-created, order-cancelled topics
 * Author: Haritha Vankayalapati
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class OrderEventConsumer {

    private final PaymentRepository paymentRepository;
    private final ObjectMapper objectMapper;

    @KafkaListener(topics = "order-created", groupId = "payment-service-group")
    public void handleOrderCreated(String message) {
        log.info("📩 Received ORDER_CREATED event: {}", message);
        try {
            JsonNode orderNode = objectMapper.readTree(message);
            Long orderId      = orderNode.get("id").asLong();
            BigDecimal amount = new BigDecimal(orderNode.get("totalAmount").asText());

            // Simulate payment processing (in production: integrate Stripe/PayPal)
            Payment payment = Payment.builder()
                    .orderId(orderId)
                    .amount(amount)
                    .paymentMethod("CREDIT_CARD")
                    .transactionId("TXN-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase())
                    .status("COMPLETED")
                    .build();

            paymentRepository.save(payment);
            log.info("✅ Payment processed for order ID: {} | Transaction: {}", orderId, payment.getTransactionId());

        } catch (Exception e) {
            log.error("❌ Failed to process payment for order event: {}", e.getMessage());
        }
    }

    @KafkaListener(topics = "order-cancelled", groupId = "payment-service-group")
    public void handleOrderCancelled(String message) {
        log.info("📩 Received ORDER_CANCELLED event: {}", message);
        try {
            JsonNode orderNode = objectMapper.readTree(message);
            Long orderId = orderNode.get("id").asLong();

            paymentRepository.findByOrderId(orderId).ifPresent(payment -> {
                payment.setStatus("REFUNDED");
                paymentRepository.save(payment);
                log.info("💰 Payment refunded for order ID: {}", orderId);
            });
        } catch (Exception e) {
            log.error("❌ Failed to process cancellation: {}", e.getMessage());
        }
    }
}
