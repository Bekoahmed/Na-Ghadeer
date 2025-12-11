import { useState, useMemo } from 'react';
import { products } from '@/data/mockData';
import { CategoryType } from '@/types/pos';
import { ProductCard } from '@/components/pos/ProductCard';
import { Cart } from '@/components/pos/Cart';
import { CategoryFilter } from '@/components/pos/CategoryFilter';
import { SearchBar } from '@/components/pos/SearchBar';

const POS = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen flex">
      {/* Cart - Left Side */}
      <div className="w-96 h-screen sticky top-0 p-4 border-l border-border bg-background/50">
        <Cart />
      </div>

      {/* Products Grid - Right Side */}
      <div className="flex-1 p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">نقطة البيع</h1>
            <p className="text-muted-foreground">اختر المنتجات لإضافتها للسلة</p>
          </div>
          <div className="text-left">
            <p className="text-sm text-muted-foreground">التاريخ</p>
            <p className="font-semibold text-foreground">
              {new Date().toLocaleDateString('ar-SA', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>

        {/* Search */}
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {/* Categories */}
        <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto rounded-full bg-secondary flex items-center justify-center mb-4">
              <span className="text-5xl">🔍</span>
            </div>
            <p className="text-xl font-medium text-foreground">لا توجد منتجات</p>
            <p className="text-muted-foreground">جرب البحث بكلمات مختلفة</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default POS;
