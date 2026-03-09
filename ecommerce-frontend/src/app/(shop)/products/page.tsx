'use client'

import { useQuery } from '@tanstack/react-query';
import { getProducts } from '@/services/productService';
import Link from 'next/link';

export default function ProductsPage() {
  const { data: response, isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (isError) {
    return <div className="text-center py-20 text-red-600">Failed to load products.</div>;
  }

  const products = response?.data || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">All Products</h1>
      
      {products.length === 0 ? (
        <div className="text-center py-12 text-gray-500 bg-white rounded-2xl shadow-sm border border-gray-100">
          No products available yet. Check back later!
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product: any) => (
            <Link 
              href={`/products/${product.id}`} 
              key={product.id} className="group flex flex-col bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 overflow-hidden"
            >
              <div className="aspect-square bg-gray-50 overflow-hidden relative">
                {product.images && product.images.length > 0 ? (
                  <img 
                    src={product.images[0].imageUrl} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex justify-center items-center text-gray-400 bg-gray-100">
                    No Image
                  </div>
                )}
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
                  {product.category?.name}
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                  {product.name}
                </h3>
                <div className="mt-auto pt-4 flex items-center justify-between">
                  <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
