'use client'

import { useQuery } from '@tanstack/react-query';
import api from '@/lib/axios';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const fetchOrders = async () => {
    const res = await api.get('/orders');
    return res.data;
};

export default function OrderHistoryPage() {
    const { token } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        if(!token) router.push('/auth/login');
    }, [token, router]);

    const { data: response, isLoading, isError } = useQuery({
        queryKey: ['orders'],
        queryFn: fetchOrders,
        enabled: !!token
    });

    if (isLoading) return <div className="flex justify-center py-20"><div className="animate-spin w-10 h-10 border-4 border-blue-600 rounded-full border-t-transparent"></div></div>;
    if (isError) return <div className="text-center py-20 text-red-600">Failed to load orders.</div>;

    const orders = response?.data || [];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Order History</h1>
            
            {orders.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100">
                    <p className="text-gray-500 mb-4">You haven't placed any orders yet.</p>
                    <Link href="/products" className="text-blue-600 font-medium hover:underline">Start Shopping</Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order: any) => (
                        <div key={order.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-4">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">Order #{order.id}</h3>
                                    <p className="text-sm text-gray-500">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                                </div>
                                <div className="text-right">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                        order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' :
                                        order.status === 'CANCELLED' ? 'bg-red-100 text-red-800' :
                                        'bg-blue-100 text-blue-800'
                                    }`}>
                                        {order.status}
                                    </span>
                                    <p className="mt-2 text-lg font-bold text-gray-900">${order.totalAmount.toFixed(2)}</p>
                                </div>
                            </div>
                            <div className="mt-4">
                                <h4 className="font-semibold text-gray-700 mb-3">Items</h4>
                                <ul className="text-sm text-gray-600 space-y-2">
                                    {order.items.map((item: any) => (
                                        <li key={item.id} className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gray-50 rounded-md border border-gray-100 flex items-center justify-center p-1">
                                                {item.product.images && item.product.images.length > 0 ? (
                                                    <img src={item.product.images[0].imageUrl} alt="product" className="object-contain w-full h-full" />
                                                ) : <span className="text-[10px] text-gray-400">IMG</span>}
                                            </div>
                                            <span>
                                                <span className="font-medium text-gray-900">{item.quantity}x</span> {item.product.name}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
