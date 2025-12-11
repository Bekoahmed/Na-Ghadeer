import { useState } from 'react';
import { categories } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import { toast } from 'sonner';

const Categories = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddCategory = () => {
    toast.info('ميزة إضافة الأصناف قادمة قريباً');
  };

  const handleEdit = (id: string) => {
    toast.info('ميزة تعديل الصنف قادمة قريباً');
  };

  const handleDelete = (id: string) => {
    toast.info('ميزة حذف الصنف قادمة قريباً');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">إدارة الأصناف</h1>
          <p className="text-muted-foreground">إضافة وتعديل تصنيفات المنتجات</p>
        </div>
        <Button onClick={handleAddCategory} className="gap-2">
          <Plus className="w-4 h-4" />
          إضافة صنف
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="البحث عن صنف..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pr-10"
        />
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCategories.map((category) => (
          <Card key={category.id} className="hover:border-primary/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-2xl">
                  {category.icon}
                </div>
                <div>
                  <CardTitle className="text-lg">{category.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{category.id}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-2"
                  onClick={() => handleEdit(category.id)}
                >
                  <Edit2 className="w-4 h-4" />
                  تعديل
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  className="gap-2"
                  onClick={() => handleDelete(category.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto rounded-full bg-secondary flex items-center justify-center mb-4">
            <span className="text-5xl">📂</span>
          </div>
          <p className="text-xl font-medium text-foreground">لا توجد أصناف</p>
          <p className="text-muted-foreground">ابدأ بإضافة صنف جديد</p>
        </div>
      )}
    </div>
  );
};

export default Categories;
