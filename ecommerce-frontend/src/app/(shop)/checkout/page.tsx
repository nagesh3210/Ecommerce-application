'use client'

import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import api from '@/lib/axios';

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCartStore();
  const { token } = useAuthStore();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      router.push('/auth/login?redirect=/checkout');
    }
  }, [token, router]);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Mock Address ID for now.
      const res = await api.post('/orders', { shippingAddressId: 1 });
      
      if(res.data.success) {
         clearCart();
         router.push(`/orders/${res.data.data.id}/success`);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to place order.');
    } finally {
      setLoading(false);
    }
  };

  if (!token || items.length === 0) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">Checkout</h1>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8">
          <h2 className="text-xl font-bold mb-6">Order Review</h2>
          <div className="divide-y divide-gray-100 mb-6">
            {items.map(item => (
              <div key={item.productId} className="flex justify-between py-4">
                <span className="text-gray-600">{item.quantity}x {item.name}</span>
                <span className="font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-200 pt-6 flex justify-between">
            <span className="text-xl font-bold">Total</span>
            <span className="text-xl font-bold text-blue-600">${getTotal().toFixed(2)}</span>
          </div>

          {error && <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-lg">{error}</div>}

          <form className="mt-8" onSubmit={handlePlaceOrder}>
             <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
               <h3 className="text-lg font-semibold mb-2">Shipping Info</h3>
               <p className="text-sm text-gray-600">We'll ship this order to your default saved address.</p>
             </div>
             
             <button
               disabled={loading}
               type="submit"
               className="w-full bg-blue-600 text-white rounded-full py-4 font-bold hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-md hover:shadow-lg"
             >
               {loading ? 'Processing Secure Payment...' : 'Confirm & Place Order'}
             </button>
          </form>
        </div>
      </div>
    </div>
  );
}
