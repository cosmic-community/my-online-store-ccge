import Link from 'next/link';
import { getAllProducts, getAllCategories, getAllReviews } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import ReviewCard from '@/components/ReviewCard';

export default async function HomePage() {
  const [products, categories, reviews] = await Promise.all([
    getAllProducts(),
    getAllCategories(),
    getAllReviews(),
  ]);

  const featuredProducts = products.slice(0, 4);
  const topCategories = categories.slice(0, 3);
  const topReviews = reviews.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-400 rounded-full blur-3xl" />
        </div>
        <div className="container-custom relative py-20 md:py-32">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Discover Quality Products
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              Shop the latest collection with confidence. Premium quality, exceptional value.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link
                href="/products"
                className="bg-white text-brand-700 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                Shop Now
              </Link>
              <Link
                href="/categories"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-brand-700 transition-colors"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      {topCategories.length > 0 && (
        <section className="py-16">
          <div className="container-custom">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Shop by Category</h2>
                <p className="text-gray-600">Find exactly what you're looking for</p>
              </div>
              <Link href="/categories" className="text-brand-600 font-semibold hover:underline hidden md:block">
                View all →
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {topCategories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container-custom">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Featured Products</h2>
                <p className="text-gray-600">Handpicked favorites for you</p>
              </div>
              <Link href="/products" className="text-brand-600 font-semibold hover:underline hidden md:block">
                View all →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews Section */}
      {topReviews.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">What Customers Say</h2>
              <p className="text-gray-600">Real reviews from real buyers</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {topReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/reviews" className="text-brand-600 font-semibold hover:underline">
                Read all reviews →
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}