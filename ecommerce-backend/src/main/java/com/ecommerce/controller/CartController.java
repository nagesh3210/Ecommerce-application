package com.ecommerce.controller;

import com.ecommerce.dto.request.CartItemRequest;
import com.ecommerce.dto.response.ApiResponse;
import com.ecommerce.entity.Cart;
import com.ecommerce.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    public ResponseEntity<ApiResponse<Cart>> getCart(Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(ApiResponse.success(cartService.getCart(email), "Cart fetched successfully"));
    }

    @PostMapping("/items")
    public ResponseEntity<ApiResponse<Cart>> addToCart(@RequestBody CartItemRequest request, Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(ApiResponse.success(cartService.addToCart(request, email), "Item added to cart"));
    }

    @PutMapping("/items/{id}")
    public ResponseEntity<ApiResponse<Cart>> updateCartItem(@PathVariable Long id, @RequestParam Integer quantity, Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(ApiResponse.success(cartService.updateCartItem(id, quantity, email), "Cart item updated"));
    }

    @DeleteMapping("/items/{id}")
    public ResponseEntity<ApiResponse<Cart>> removeFromCart(@PathVariable Long id, Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(ApiResponse.success(cartService.removeFromCart(id, email), "Item removed from cart"));
    }

    @DeleteMapping("/clear")
    public ResponseEntity<ApiResponse<Object>> clearCart(Authentication authentication) {
        String email = authentication.getName();
        cartService.clearCart(email);
        return ResponseEntity.ok(ApiResponse.success(null, "Cart cleared successfully"));
    }
}
