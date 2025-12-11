import { useState } from 'react';
import { users } from '@/data/mockData';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Edit2, Trash2, Search, Shield, User as UserIcon } from 'lucide-react';
import { toast } from 'sonner';

const Users = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleName = (role: string) => {
    switch (role) {
      case 'admin':
        return 'مدير النظام';
      case 'manager':
        return 'مشرف';
      case 'cashier':
        return 'كاشير';
      default:
        return role;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-destructive/20 text-destructive';
      case 'manager':
        return 'bg-accent/20 text-accent';
      case 'cashier':
        return 'bg-primary/20 text-primary';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  const handleAddUser = () => {
    toast.info('ميزة إضافة المستخدمين قادمة قريباً');
  };

  const handleEdit = (id: string) => {
    toast.info('ميزة تعديل المستخدم قادمة قريباً');
  };

  const handleDelete = (id: string) => {
    toast.info('ميزة حذف المستخدم قادمة قريباً');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">إدارة المستخدمين</h1>
          <p className="text-muted-foreground">عدد المستخدمين: {users.length}</p>
        </div>
        <Button onClick={handleAddUser} className="gap-2">
          <Plus className="w-4 h-4" />
          إضافة مستخدم
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="البحث عن مستخدم..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pr-10"
        />
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredUsers.map((user) => (
          <Card key={user.id} className="hover:border-primary/50 transition-colors">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-xl font-bold">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{user.name}</h3>
                    <p className="text-sm text-muted-foreground">@{user.username}</p>
                  </div>
                </div>
                {user.role === 'admin' && (
                  <Shield className="w-5 h-5 text-destructive" />
                )}
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm ${getRoleColor(user.role)}`}>
                    {getRoleName(user.role)}
                  </span>
                </div>
                {user.email && (
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-2"
                  onClick={() => handleEdit(user.id)}
                >
                  <Edit2 className="w-4 h-4" />
                  تعديل
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  className="gap-2"
                  onClick={() => handleDelete(user.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto rounded-full bg-secondary flex items-center justify-center mb-4">
            <UserIcon className="w-12 h-12 text-muted-foreground" />
          </div>
          <p className="text-xl font-medium text-foreground">لا يوجد مستخدمين</p>
          <p className="text-muted-foreground">ابدأ بإضافة مستخدم جديد</p>
        </div>
      )}
    </div>
  );
};

export default Users;
