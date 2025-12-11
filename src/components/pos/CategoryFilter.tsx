import { CategoryType } from '@/types/pos';
import { categories } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  selected: CategoryType | 'all';
  onSelect: (category: CategoryType | 'all') => void;
}

export const CategoryFilter = ({ selected, onSelect }: CategoryFilterProps) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      <button
        onClick={() => onSelect('all')}
        className={cn(
          'px-4 py-2 rounded-xl font-medium transition-all duration-200 whitespace-nowrap',
          selected === 'all'
            ? 'gradient-primary text-primary-foreground'
            : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
        )}
      >
        🏪 الكل
      </button>
      
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelect(category.id)}
          className={cn(
            'px-4 py-2 rounded-xl font-medium transition-all duration-200 whitespace-nowrap',
            selected === category.id
              ? 'gradient-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          )}
        >
          {category.icon} {category.name}
        </button>
      ))}
    </div>
  );
};
