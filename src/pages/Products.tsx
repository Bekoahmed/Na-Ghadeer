import { useState } from 'react';
import { products, categories } from '@/data/mockData';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Edit2, Trash2, Search, Package } from 'lucide-react';
import { toast } from 'sonner';

const Products = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddProduct = () => {
    toast.info('ميزة إضافة المنتجات قادمة قريباً');
  };

  const handleEdit = (id: string) => {
    toast.info('ميزة تعديل المنتج قادمة قريباً');
  };

  const handleDelete = (id: string) => {
    toast.info('ميزة حذف المنتج قادمة قريباً');
  };

  const getCategoryName = (categoryId: string) => {
    return categories.find((c) => c.id === categoryId)?.name || categoryId;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">إدارة المنتجات</h1>
          <p className="text-muted-foreground">عدد المنتجات: {products.length}</p>
        </div>
        <Button onClick={handleAddProduct} className="gap-2">
          <Plus className="w-4 h-4" />
          إضافة منتج
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="البحث عن منتج..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="h-11 px-4 rounded-lg border-2 border-border bg-secondary text-foreground focus:border-primary outline-none"
        >
          <option value="all">جميع الأصناف</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Products Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-right p-4 font-semibold text-foreground">المنتج</th>
                  <th className="text-right p-4 font-semibold text-foreground">الصنف</th>
                  <th className="text-right p-4 font-semibold text-foreground">السعر</th>
                  <th className="text-right p-4 font-semibold text-foreground">المخزون</th>
                  <th className="text-center p-4 font-semibold text-foreground">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-border hover:bg-secondary/30 transition-colors"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                          <Package className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <span className="font-medium text-foreground">{product.name}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm">
                        {getCategoryName(product.category)}
                      </span>
                    </td>
                    <td className="p-4 font-semibold text-primary">
                      {product.price.toFixed(2)} ر.س
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          (product.stock || 0) < 10
                            ? 'bg-destructive/20 text-destructive'
                            : 'bg-success/20 text-success'
                        }`}
                      >
                        {product.stock || 0}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(product.id)}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleDelete(product.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto rounded-full bg-secondary flex items-center justify-center mb-4">
            <span className="text-5xl">📦</span>
          </div>
          <p className="text-xl font-medium text-foreground">لا توجد منتجات</p>
          <p className="text-muted-foreground">جرب البحث بكلمات مختلفة</p>
        </div>
      )}
    </div>
  );
};

export default Products;
