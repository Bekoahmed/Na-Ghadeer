import { NavLink } from '@/components/NavLink';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  FolderTree,
  Users,
  BarChart3,
  LogOut,
  Settings,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { to: '/pos', icon: ShoppingCart, label: 'نقطة البيع' },
  { to: '/categories', icon: FolderTree, label: 'إدارة الأصناف' },
  { to: '/products', icon: Package, label: 'إدارة المنتجات' },
  { to: '/users', icon: Users, label: 'إدارة المستخدمين', adminOnly: true },
  { to: '/reports', icon: BarChart3, label: 'التقارير' },
];

export const Sidebar = () => {
  const { user, logout } = useAuth();

  return (
    <aside className="fixed right-0 top-0 h-screen w-64 bg-sidebar border-l border-sidebar-border flex flex-col z-50">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-xl font-bold text-gradient">
          مؤسسة غدير نجد
        </h1>
        <p className="text-sm text-muted-foreground mt-1">للمواد الغذائية</p>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold">
            {user?.name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-sidebar-foreground">{user?.name}</p>
            <p className="text-xs text-muted-foreground">
              {user?.role === 'admin' ? 'مدير' : user?.role === 'manager' ? 'مشرف' : 'كاشير'}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          if (item.adminOnly && user?.role !== 'admin') return null;
          
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-all duration-200"
              activeClassName="bg-sidebar-accent text-sidebar-primary border-r-4 border-sidebar-primary"
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={logout}
        >
          <LogOut className="w-5 h-5" />
          <span>تسجيل الخروج</span>
        </Button>
      </div>
    </aside>
  );
};
