import Link from 'next/link';
import { Product } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function ProductCard({ product }: { product: Product }) {
  const image = product.metadata?.featured_image;
  const price = product.metadata?.price;
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status);
  const name = getMetafieldValue(product.metadata?.name) || product.title;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
    >
      <div className="aspect-square bg-gray-100 overflow-hidden relative">
        {image ? (
          <img
            src={`${image.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            width={400}
            height={400}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
        {inventoryStatus && (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
            {inventoryStatus}
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-brand-600 transition-colors">
          {name}
        </h3>
        {product.metadata?.category && (
          <p className="text-xs text-gray-500 mb-2">
            {getMetafieldValue(product.metadata.category.metadata?.name) || product.metadata.category.title}
          </p>
        )}
        {price !== undefined && (
          <p className="text-xl font-bold text-gray-900">
            ${typeof price === 'number' ? price.toFixed(2) : price}
          </p>
        )}
      </div>
    </Link>
  );
}