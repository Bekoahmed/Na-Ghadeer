import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2, CreditCard, Banknote, Printer, X } from 'lucide-react';
import { toast } from 'sonner';

export const Cart = () => {
  const { items, updateQuantity, removeItem, clearCart, total, tax, grandTotal, itemCount } = useCart();

  const handlePayment = (method: 'cash' | 'card') => {
    if (items.length === 0) {
      toast.error('السلة فارغة');
      return;
    }
    
    toast.success(`تم الدفع بنجاح - ${method === 'cash' ? 'نقداً' : 'بالبطاقة'}`);
    clearCart();
  };

  const handlePrint = () => {
    if (items.length === 0) {
      toast.error('السلة فارغة');
      return;
    }
    toast.success('جاري طباعة الفاتورة...');
  };

  return (
    <div className="h-full flex flex-col bg-card rounded-2xl border border-border">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground">سلة المشتريات</h2>
          <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-semibold">
            {itemCount} عنصر
          </span>
        </div>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
              <span className="text-4xl">🛒</span>
            </div>
            <p>السلة فارغة</p>
            <p className="text-sm">أضف منتجات للبدء</p>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 animate-scale-in"
            >
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{item.name}</h4>
                <p className="text-sm text-primary">
                  {item.price.toFixed(2)} × {item.quantity} = {(item.price * item.quantity).toFixed(2)} ر.س
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 rounded-lg bg-secondary hover:bg-destructive/20 flex items-center justify-center transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-semibold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 rounded-lg bg-secondary hover:bg-primary/20 flex items-center justify-center transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  onClick={() => removeItem(item.id)}
                  className="w-8 h-8 rounded-lg bg-secondary hover:bg-destructive/20 text-destructive flex items-center justify-center transition-colors mr-2"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Summary */}
      <div className="p-4 border-t border-border space-y-3">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">المجموع الفرعي</span>
            <span className="font-medium">{total.toFixed(2)} ر.س</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">ضريبة القيمة المضافة (15%)</span>
            <span className="font-medium">{tax.toFixed(2)} ر.س</span>
          </div>
          <div className="flex justify-between text-lg pt-2 border-t border-border">
            <span className="font-bold">الإجمالي</span>
            <span className="font-bold text-primary">{grandTotal.toFixed(2)} ر.س</span>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="success"
            className="gap-2"
            onClick={() => handlePayment('cash')}
          >
            <Banknote className="w-4 h-4" />
            نقداً
          </Button>
          <Button
            variant="default"
            className="gap-2"
            onClick={() => handlePayment('card')}
          >
            <CreditCard className="w-4 h-4" />
            بطاقة
          </Button>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={handlePrint}
          >
            <Printer className="w-4 h-4" />
            طباعة
          </Button>
          <Button
            variant="destructive"
            className="gap-2"
            onClick={clearCart}
          >
            <X className="w-4 h-4" />
            إفراغ
          </Button>
        </div>
      </div>
    </div>
  );
};
