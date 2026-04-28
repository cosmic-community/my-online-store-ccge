import { getAllProducts } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <div className="container-custom py-12">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">All Products</h1>
        <p className="text-gray-600 text-lg">Explore our complete catalog</p>
      </div>
      {products.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl">
          <p className="text-gray-600">No products available yet.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}