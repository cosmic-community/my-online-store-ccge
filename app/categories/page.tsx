import { getAllCategories } from '@/lib/cosmic';
import CategoryCard from '@/components/CategoryCard';

export default async function CategoriesPage() {
  const categories = await getAllCategories();

  return (
    <div className="container-custom py-12">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Shop by Category</h1>
        <p className="text-gray-600 text-lg">Browse our curated collections</p>
      </div>
      {categories.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl">
          <p className="text-gray-600">No categories available yet.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      )}
    </div>
  );
}