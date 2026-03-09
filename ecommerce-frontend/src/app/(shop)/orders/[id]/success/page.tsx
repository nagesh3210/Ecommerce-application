'use client'

import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function OrderSuccessPage({ params }: { params: { id: string } }) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="flex justify-center mb-6">
        <CheckCircle className="w-20 h-20 text-green-500" />
      </div>
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Order Confirmed!</h1>
      <p className="text-xl text-gray-600 mb-8">
        Thank you for your purchase. Your order #{params.id} has been received and is being processed.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link 
          href={`/profile/orders`} 
          className="bg-gray-900 text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition-colors shadow-sm"
        >
          View Order History
        </Link>
        <Link 
          href="/products" 
          className="bg-blue-50 text-blue-700 px-8 py-3 rounded-full font-bold hover:bg-blue-100 transition-colors shadow-sm"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
