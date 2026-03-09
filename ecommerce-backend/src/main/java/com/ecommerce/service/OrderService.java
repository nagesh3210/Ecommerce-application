package com.ecommerce.service;

import com.ecommerce.dto.request.OrderRequest;
import com.ecommerce.entity.Order;
import java.util.List;

public interface OrderService {
    Order createOrder(OrderRequest request, String userEmail);
    List<Order> getUserOrders(String userEmail);
    Order getOrderById(Long id, String userEmail);
    Order cancelOrder(Long id, String userEmail);
    String trackOrder(Long id, String userEmail);
}
