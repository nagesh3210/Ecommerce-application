import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            The Future of Tech is Here
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mb-10">
            Discover our premium selection of electronics, from high-performance laptops to the latest smartphones and accessories.
          </p>
          <Link 
            href="/products" 
            className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-block"
          >
            Shop Now
          </Link>
        </div>
      </div>

      {/* Categories/Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Featured Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {['Laptops', 'Smartphones', 'Accessories'].map((category) => (
            <Link href={`/products?category=${category.toLowerCase()}`} key={category} className="group relative rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all aspect-video flex items-center justify-center border border-gray-100 bg-gray-50">
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent z-10 transition-opacity group-hover:opacity-80" />
              <div className="relative z-20 text-center p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{category}</h3>
                <span className="text-sm font-medium text-blue-200 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 inline-block">Explore Collection &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
