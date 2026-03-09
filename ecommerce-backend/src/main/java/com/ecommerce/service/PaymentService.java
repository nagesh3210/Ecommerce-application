package com.ecommerce.service;

import com.ecommerce.dto.request.PaymentRequest;
import com.ecommerce.entity.Payment;

public interface PaymentService {
    Payment initiatePayment(PaymentRequest request, String userEmail);
    Payment confirmPayment(Long paymentId, String userEmail);
    Payment getPaymentByOrderId(Long orderId, String userEmail);
}
