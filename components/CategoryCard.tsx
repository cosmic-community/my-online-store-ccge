import Link from 'next/link';
import { Category } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function CategoryCard({ category }: { category: Category }) {
  const image = category.metadata?.image;
  const name = getMetafieldValue(category.metadata?.name) || category.title;
  const description = getMetafieldValue(category.metadata?.description);

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative h-64 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
    >
      {image ? (
        <img
          src={`${image.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          width={600}
          height={400}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-brand-500 to-brand-700" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      <div className="relative h-full flex flex-col justify-end p-6 text-white">
        <h3 className="text-2xl font-bold mb-2">{name}</h3>
        {description && (
          <p className="text-sm text-gray-200 line-clamp-2">{description}</p>
        )}
      </div>
    </Link>
  );
}