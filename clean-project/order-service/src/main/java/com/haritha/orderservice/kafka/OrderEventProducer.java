package com.haritha.orderservice.kafka;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.haritha.orderservice.model.Order;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

/**
 * Kafka Producer — publishes order events to Kafka topics
 * Payment Service consumes these events to process payments
 * Author: Haritha Vankayalapati
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class OrderEventProducer {

    private final KafkaTemplate<String, String> kafkaTemplate;
    private final ObjectMapper objectMapper;

    public static final String ORDER_CREATED_TOPIC  = "order-created";
    public static final String ORDER_CANCELLED_TOPIC = "order-cancelled";

    public void publishOrderCreated(Order order) {
        try {
            String message = objectMapper.writeValueAsString(order);
            kafkaTemplate.send(ORDER_CREATED_TOPIC, order.getId().toString(), message);
            log.info("📨 Published ORDER_CREATED event for order ID: {}", order.getId());
        } catch (Exception e) {
            log.error("Failed to publish order created event: {}", e.getMessage());
        }
    }

    public void publishOrderCancelled(Order order) {
        try {
            String message = objectMapper.writeValueAsString(order);
            kafkaTemplate.send(ORDER_CANCELLED_TOPIC, order.getId().toString(), message);
            log.info("📨 Published ORDER_CANCELLED event for order ID: {}", order.getId());
        } catch (Exception e) {
            log.error("Failed to publish order cancelled event: {}", e.getMessage());
        }
    }
}
