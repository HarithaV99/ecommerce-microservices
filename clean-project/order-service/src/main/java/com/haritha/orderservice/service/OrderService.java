package com.haritha.orderservice.service;

import com.haritha.orderservice.dto.OrderRequest;
import com.haritha.orderservice.kafka.OrderEventProducer;
import com.haritha.orderservice.model.Order;
import com.haritha.orderservice.model.OrderItem;
import com.haritha.orderservice.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderEventProducer orderEventProducer;

    @Transactional
    public Order createOrder(OrderRequest request) {
        // Calculate total
        BigDecimal total = request.getItems().stream()
                .map(item -> item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Order order = Order.builder()
                .userId(request.getUserId())
                .totalAmount(total)
                .shippingAddress(request.getShippingAddress())
                .status("PENDING")
                .build();

        List<OrderItem> items = request.getItems().stream().map(i -> OrderItem.builder()
                .order(order)
                .productId(i.getProductId())
                .quantity(i.getQuantity())
                .price(i.getPrice())
                .build()).collect(Collectors.toList());

        order.setItems(items);
        Order savedOrder = orderRepository.save(order);

        // Publish event to Kafka — Payment Service will consume this
        orderEventProducer.publishOrderCreated(savedOrder);
        log.info("✅ Order created with ID: {} and published to Kafka", savedOrder.getId());

        return savedOrder;
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found: " + id));
    }

    @Transactional
    public Order updateOrderStatus(Long orderId, String status) {
        Order order = getOrderById(orderId);
        order.setStatus(status);
        Order updated = orderRepository.save(order);

        if ("CANCELLED".equals(status)) {
            orderEventProducer.publishOrderCancelled(updated);
        }
        return updated;
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
}
