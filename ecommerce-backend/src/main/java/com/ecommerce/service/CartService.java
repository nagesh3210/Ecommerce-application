package com.ecommerce.service;

import com.ecommerce.dto.request.CartItemRequest;
import com.ecommerce.entity.Cart;

public interface CartService {
    Cart getCart(String userEmail);
    Cart addToCart(CartItemRequest request, String userEmail);
    Cart updateCartItem(Long cartItemId, Integer quantity, String userEmail);
    Cart removeFromCart(Long cartItemId, String userEmail);
    void clearCart(String userEmail);
}
