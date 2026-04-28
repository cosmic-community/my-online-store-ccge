// app/products/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProductBySlug, getReviewsByProduct, getVariantsByProduct, getMetafieldValue } from '@/lib/cosmic';
import ReviewCard from '@/components/ReviewCard';

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const [reviews, variants] = await Promise.all([
    getReviewsByProduct(product.id),
    getVariantsByProduct(product.id),
  ]);

  const name = getMetafieldValue(product.metadata?.name) || product.title;
  const description = getMetafieldValue(product.metadata?.description);
  const price = product.metadata?.price;
  const sku = getMetafieldValue(product.metadata?.sku);
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status);
  const stockQuantity = product.metadata?.stock_quantity;
  const featuredImage = product.metadata?.featured_image;
  const gallery = product.metadata?.gallery || [];
  const category = product.metadata?.category;

  const avgRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + (typeof r.metadata?.rating === 'number' ? r.metadata.rating : 0), 0) / reviews.length
    : 0;

  return (
    <div className="container-custom py-12">
      <Link href="/products" className="text-brand-600 font-medium hover:underline mb-6 inline-block">
        ← Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        {/* Images */}
        <div>
          {featuredImage ? (
            <div className="aspect-square bg-white rounded-2xl overflow-hidden shadow-md mb-4">
              <img
                src={`${featuredImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                alt={name}
                className="w-full h-full object-cover"
                width={600}
                height={600}
              />
            </div>
          ) : (
            <div className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center">
              <span className="text-gray-400">No Image</span>
            </div>
          )}
          {gallery.length > 0 && (
            <div className="grid grid-cols-4 gap-3">
              {gallery.slice(0, 4).map((img, idx) => (
                <div key={idx} className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm">
                  <img
                    src={`${img.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                    alt={`${name} ${idx + 1}`}
                    className="w-full h-full object-cover"
                    width={150}
                    height={150}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="text-brand-600 text-sm font-semibold uppercase tracking-wide hover:underline"
            >
              {getMetafieldValue(category.metadata?.name) || category.title}
            </Link>
          )}
          <h1 className="text-4xl font-bold text-gray-900 mt-2 mb-4">{name}</h1>

          {reviews.length > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className={`w-5 h-5 ${star <= Math.round(avgRating) ? 'text-yellow-400' : 'text-gray-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-600 text-sm">
                {avgRating.toFixed(1)} ({reviews.length} reviews)
              </span>
            </div>
          )}

          {price !== undefined && (
            <p className="text-4xl font-bold text-gray-900 mb-6">
              ${typeof price === 'number' ? price.toFixed(2) : price}
            </p>
          )}

          {description && (
            <p className="text-gray-700 leading-relaxed mb-6">{description}</p>
          )}

          <div className="space-y-3 mb-6 bg-gray-50 rounded-xl p-5">
            {sku && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">SKU</span>
                <span className="font-medium text-gray-900">{sku}</span>
              </div>
            )}
            {inventoryStatus && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Status</span>
                <span className="font-medium text-gray-900">{inventoryStatus}</span>
              </div>
            )}
            {stockQuantity !== undefined && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">In Stock</span>
                <span className="font-medium text-gray-900">{stockQuantity} units</span>
              </div>
            )}
          </div>

          <button className="w-full bg-brand-600 text-white py-4 rounded-full font-semibold hover:bg-brand-700 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>

      {/* Variants */}
      {variants.length > 0 && (
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Variants</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {variants.map((variant) => {
              const variantImage = variant.metadata?.image;
              const variantName = getMetafieldValue(variant.metadata?.variant_name) || variant.title;
              const variantPrice = variant.metadata?.price;
              return (
                <div key={variant.id} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                  {variantImage && (
                    <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-3">
                      <img
                        src={`${variantImage.imgix_url}?w=400&h=400&fit=crop&auto=format,compress`}
                        alt={variantName}
                        className="w-full h-full object-cover"
                        width={200}
                        height={200}
                      />
                    </div>
                  )}
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">{variantName}</h3>
                  {variantPrice !== undefined && (
                    <p className="text-brand-600 font-bold">
                      ${typeof variantPrice === 'number' ? variantPrice.toFixed(2) : variantPrice}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Reviews */}
      {reviews.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}