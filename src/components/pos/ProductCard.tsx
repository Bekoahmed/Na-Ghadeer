import { Product } from '@/types/pos';
import { useCart } from '@/contexts/CartContext';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const categoryColors: Record<string, string> = {
  beverages: 'from-blue-500/20 to-blue-600/10 border-blue-500/30 hover:border-blue-500',
  snacks: 'from-amber-500/20 to-amber-600/10 border-amber-500/30 hover:border-amber-500',
  dairy: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 hover:border-emerald-500',
  bakery: 'from-orange-500/20 to-orange-600/10 border-orange-500/30 hover:border-orange-500',
  fruits: 'from-pink-500/20 to-pink-600/10 border-pink-500/30 hover:border-pink-500',
};

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCart();

  return (
    <button
      onClick={() => addItem(product)}
      className={`relative w-full p-4 rounded-xl border-2 bg-gradient-to-br ${categoryColors[product.category]} transition-all duration-200 hover:scale-[1.02] active:scale-95 text-right group`}
    >
      <div className="absolute top-2 left-2 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <Plus className="w-4 h-4 text-primary" />
      </div>
      
      <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
        {product.name}
      </h3>
      
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-primary">
          {product.price.toFixed(2)} ر.س
        </span>
        {product.stock !== undefined && product.stock < 10 && (
          <span className="text-xs text-destructive">
            متبقي: {product.stock}
          </span>
        )}
      </div>
    </button>
  );
};
