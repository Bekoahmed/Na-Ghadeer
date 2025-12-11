import { Product, Category, User, Sale, CategoryType } from '@/types/pos';

export const categories: Category[] = [
  { id: 'beverages', name: 'مشروبات', icon: '🥤', color: 'category-beverages' },
  { id: 'snacks', name: 'وجبات خفيفة', icon: '🍿', color: 'category-snacks' },
  { id: 'dairy', name: 'ألبان', icon: '🥛', color: 'category-dairy' },
  { id: 'bakery', name: 'مخبوزات', icon: '🥐', color: 'category-bakery' },
  { id: 'fruits', name: 'فواكه', icon: '🍎', color: 'category-fruits' },
];

export const products: Product[] = [
  // مشروبات
  { id: '1', name: 'بيبسي 330مل', price: 3, category: 'beverages', stock: 50 },
  { id: '2', name: 'ماء معدني 500مل', price: 1.5, category: 'beverages', stock: 100 },
  { id: '3', name: 'عصير برتقال 1ل', price: 8, category: 'beverages', stock: 30 },
  { id: '4', name: 'ريد بول', price: 12, category: 'beverages', stock: 25 },
  { id: '5', name: 'شاي ليبتون', price: 4, category: 'beverages', stock: 40 },
  { id: '6', name: 'قهوة سريعة', price: 5, category: 'beverages', stock: 35 },
  
  // وجبات خفيفة
  { id: '7', name: 'شيبس ليز كبير', price: 6, category: 'snacks', stock: 45 },
  { id: '8', name: 'شوكولاتة سنيكرز', price: 4, category: 'snacks', stock: 60 },
  { id: '9', name: 'بسكويت أوريو', price: 5, category: 'snacks', stock: 40 },
  { id: '10', name: 'مكسرات مشكلة', price: 15, category: 'snacks', stock: 20 },
  { id: '11', name: 'فول سوداني', price: 8, category: 'snacks', stock: 30 },
  
  // ألبان
  { id: '12', name: 'حليب طازج 1ل', price: 7, category: 'dairy', stock: 25 },
  { id: '13', name: 'زبادي كبير', price: 4, category: 'dairy', stock: 35 },
  { id: '14', name: 'جبنة شيدر', price: 12, category: 'dairy', stock: 20 },
  { id: '15', name: 'لبن رايب', price: 5, category: 'dairy', stock: 30 },
  { id: '16', name: 'قشطة', price: 6, category: 'dairy', stock: 25 },
  
  // مخبوزات
  { id: '17', name: 'خبز أبيض', price: 3, category: 'bakery', stock: 40 },
  { id: '18', name: 'صمون', price: 2, category: 'bakery', stock: 50 },
  { id: '19', name: 'كرواسون', price: 4, category: 'bakery', stock: 25 },
  { id: '20', name: 'كيك شوكولاتة', price: 15, category: 'bakery', stock: 15 },
  { id: '21', name: 'دونات', price: 3, category: 'bakery', stock: 30 },
  
  // فواكه
  { id: '22', name: 'تفاح أحمر كيلو', price: 12, category: 'fruits', stock: 20 },
  { id: '23', name: 'موز كيلو', price: 8, category: 'fruits', stock: 25 },
  { id: '24', name: 'برتقال كيلو', price: 10, category: 'fruits', stock: 30 },
  { id: '25', name: 'عنب كيلو', price: 18, category: 'fruits', stock: 15 },
  { id: '26', name: 'فراولة علبة', price: 20, category: 'fruits', stock: 12 },
];

export const users: User[] = [
  { id: '1', username: 'admin', name: 'مدير النظام', role: 'admin', email: 'admin@ghadeer.com' },
  { id: '2', username: 'cashier1', name: 'أحمد محمد', role: 'cashier', email: 'ahmed@ghadeer.com' },
  { id: '3', username: 'cashier2', name: 'سارة خالد', role: 'cashier', email: 'sara@ghadeer.com' },
  { id: '4', username: 'manager', name: 'محمد علي', role: 'manager', email: 'mohamed@ghadeer.com' },
];

export const generateMockSales = (): Sale[] => {
  const sales: Sale[] = [];
  const now = new Date();
  
  for (let i = 0; i < 50; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() - Math.floor(Math.random() * 30));
    
    const numItems = Math.floor(Math.random() * 5) + 1;
    const items = [];
    let total = 0;
    
    for (let j = 0; j < numItems; j++) {
      const product = products[Math.floor(Math.random() * products.length)];
      const quantity = Math.floor(Math.random() * 3) + 1;
      items.push({ ...product, quantity });
      total += product.price * quantity;
    }
    
    const tax = total * 0.15;
    
    sales.push({
      id: `sale-${i}`,
      items,
      total,
      tax,
      grandTotal: total + tax,
      paymentMethod: Math.random() > 0.5 ? 'cash' : 'card',
      cashierId: users[Math.floor(Math.random() * users.length)].id,
      timestamp: date,
    });
  }
  
  return sales.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

export const mockSales = generateMockSales();
