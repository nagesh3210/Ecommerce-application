'use client'

import { useQuery } from '@tanstack/react-query';
import { getProductById } from '@/services/productService';
import { useCartStore } from '@/store/cartStore';
import { ShoppingCart } from 'lucide-react';
import { useState } from 'react';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  const { data: response, isLoading, isError } = useQuery({
    queryKey: ['product', params.id],
    queryFn: () => getProductById(params.id),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (isError || !response?.data) {
    return <div className="text-center py-20 text-red-600">Product not found.</div>;
  }

  const product = response.data;

  const handleAddToCart = () => {
    addItem({
      id: Date.now(),
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      imageUrl: product.images?.[0]?.imageUrl
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="lg:grid lg:grid-cols-2 lg:gap-x-12">
        {/* Product Images */}
        <div className="aspect-square bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 relative items-center flex justify-center p-8">
          {product.images && product.images.length > 0 ? (
            <img 
              src={product.images[0].imageUrl} 
              alt={product.name} 
              className="w-full h-full object-contain"
            />
          ) : (
             <div className="w-full h-full flex justify-center items-center text-gray-400">
               No Image Available
             </div>
          )}
        </div>

        {/* Product Info */}
        <div className="mt-10 px-4 sm:px-0 lg:mt-0 pt-6">
          <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase">
            {product.category?.name}
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mt-2 mb-4 leading-tight">{product.name}</h1>
          <div className="mt-3">
            <h2 className="sr-only">Product information</h2>
            <p className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</p>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Description</h3>
            <div className="text-base text-gray-600 space-y-6 leading-relaxed bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
              {product.description}
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 border-t border-gray-200 pt-8">
            <div className="flex items-center border-2 border-gray-200 rounded-full bg-white h-14 px-2 hover:border-blue-500 transition-colors shadow-sm">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 flex items-center justify-center text-gray-600 hover:text-black focus:outline-none text-xl font-medium"
              >-</button>
              <span className="w-12 text-center font-bold text-gray-900 text-lg">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 flex items-center justify-center text-gray-600 hover:text-black focus:outline-none text-xl font-medium"
              >+</button>
            </div>
            
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-3 transform hover:-translate-y-0.5"
            >
              <ShoppingCart className="w-6 h-6" />
              Add to Cart
            </button>
          </div>

          <div className="mt-8 text-sm text-gray-500 bg-gray-50 p-4 rounded-xl inline-block border border-gray-100">
            {product.stockQuantity > 0 ? (
               <div className="flex items-center gap-2">
                 <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                 <span className="text-green-700 font-medium tracking-wide">In stock ({product.stockQuantity} available)</span>
               </div>
            ) : (
               <div className="flex items-center gap-2">
                 <div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div>
                 <span className="text-red-700 font-medium tracking-wide">Out of stock</span>
               </div>
            )}
            <p className="mt-2 text-gray-500 font-medium ml-4.5">Usually ships within 24 hours via Priority Air.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
