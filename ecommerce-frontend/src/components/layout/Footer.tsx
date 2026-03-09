import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400 mb-6">TechStore</h3>
            <p className="text-gray-400 leading-relaxed">
              Curated premium tech products delivered right to your doorstep with incredible velocity and care.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Shop</h4>
            <ul className="space-y-3">
              <li><Link href="/products?category=laptops" className="hover:text-blue-400 transition-colors">Laptops</Link></li>
              <li><Link href="/products?category=smartphones" className="hover:text-blue-400 transition-colors">Smartphones</Link></li>
              <li><Link href="/products?category=accessories" className="hover:text-blue-400 transition-colors">Accessories</Link></li>
              <li><Link href="/products" className="hover:text-blue-400 transition-colors">All Products</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Support</h4>
            <ul className="space-y-3">
              <li><Link href="/faq" className="hover:text-blue-400 transition-colors">Help Center</Link></li>
              <li><Link href="/shipping" className="hover:text-blue-400 transition-colors">Shipping Information</Link></li>
              <li><Link href="/returns" className="hover:text-blue-400 transition-colors">Returns & Refunds</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Stay Connected</h4>
            <p className="text-gray-400 mb-4 whitespace-nowrap">Join our newsletter for exclusive deals.</p>
            <div className="flex shadow-sm">
              <input 
                type="email" 
                placeholder="Email address" 
                className="px-4 py-3 rounded-l-lg w-full bg-gray-900 border border-gray-800 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
              <button className="bg-blue-600 text-white px-6 py-3 rounded-r-lg font-medium hover:bg-blue-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} TechStore Inc. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-gray-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gray-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
