package com.ecommerce.service;

import com.ecommerce.dto.request.ProductRequest;
import com.ecommerce.entity.Product;

import java.util.List;

public interface ProductService {
    Product createProduct(ProductRequest request, String sellerEmail);
    Product updateProduct(Long id, ProductRequest request, String sellerEmail);
    void deleteProduct(Long id, String requesterEmail);
    Product getProductById(Long id);
    List<Product> getAllProducts();
}
