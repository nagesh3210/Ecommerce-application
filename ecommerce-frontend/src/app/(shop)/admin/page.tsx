'use client'

import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { Package, ShoppingBag, Users, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    const isAuthorized = user?.roles?.some((r: any) => r === 'ROLE_ADMIN' || r === 'ROLE_SELLER');
    if (!user || !isAuthorized) {
      router.push('/');
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">Admin Dashboard</h1>
        <span className="bg-blue-100 text-blue-800 text-sm font-bold px-3 py-1 rounded-full uppercase tracking-wide">
          {user.roles.includes('ROLE_ADMIN') ? 'Administrator' : 'Seller'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Total Sales', value: '$24,500', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Active Orders', value: '18', icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Products', value: '124', icon: Package, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Customers', value: '892', icon: Users, color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
        <div className="mx-auto w-16 h-16 bg-gray-50 rounded-full flex justify-center items-center mb-6 border border-gray-100">
            <Package className="w-8 h-8 text-gray-400" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Advanced Management Features</h2>
        <p className="text-gray-500 max-w-2xl mx-auto mb-8 leading-relaxed">
          The full suite of product management, live order tracking, and dynamic analytics tools are currently being rolled out in the next update.
        </p>
        <Link href="/" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-blue-700 bg-blue-100 hover:bg-blue-200 transition-colors">
          Return to Storefront
        </Link>
      </div>
    </div>
  );
}
