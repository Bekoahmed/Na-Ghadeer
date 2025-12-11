import { useState, useMemo } from 'react';
import { mockSales } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Calendar, TrendingUp, DollarSign, ShoppingBag, CreditCard, Banknote } from 'lucide-react';

type ReportPeriod = 'weekly' | 'monthly';

const COLORS = ['#14b8a6', '#f97316', '#22c55e', '#ef4444', '#8b5cf6'];

const Reports = () => {
  const [period, setPeriod] = useState<ReportPeriod>('weekly');

  const { salesData, totals, paymentMethodData } = useMemo(() => {
    const now = new Date();
    const daysToShow = period === 'weekly' ? 7 : 30;
    const startDate = new Date(now);
    startDate.setDate(startDate.getDate() - daysToShow);

    const filteredSales = mockSales.filter(
      (sale) => sale.timestamp >= startDate && sale.timestamp <= now
    );

    // Group by date
    const groupedByDate: Record<string, { sales: number; transactions: number }> = {};
    
    for (let i = 0; i < daysToShow; i++) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const dateStr = date.toLocaleDateString('ar-SA', { month: 'short', day: 'numeric' });
      groupedByDate[dateStr] = { sales: 0, transactions: 0 };
    }

    filteredSales.forEach((sale) => {
      const dateStr = sale.timestamp.toLocaleDateString('ar-SA', { month: 'short', day: 'numeric' });
      if (groupedByDate[dateStr]) {
        groupedByDate[dateStr].sales += sale.grandTotal;
        groupedByDate[dateStr].transactions += 1;
      }
    });

    const salesData = Object.entries(groupedByDate)
      .map(([date, data]) => ({
        date,
        sales: Math.round(data.sales * 100) / 100,
        transactions: data.transactions,
      }))
      .reverse();

    const totals = {
      sales: filteredSales.reduce((sum, sale) => sum + sale.grandTotal, 0),
      transactions: filteredSales.length,
      avgTransaction: filteredSales.length > 0
        ? filteredSales.reduce((sum, sale) => sum + sale.grandTotal, 0) / filteredSales.length
        : 0,
      cash: filteredSales.filter((s) => s.paymentMethod === 'cash').length,
      card: filteredSales.filter((s) => s.paymentMethod === 'card').length,
    };

    const paymentMethodData = [
      { name: 'نقداً', value: totals.cash },
      { name: 'بطاقة', value: totals.card },
    ];

    return { salesData, totals, paymentMethodData };
  }, [period]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">التقارير</h1>
          <p className="text-muted-foreground">تحليل المبيعات والأداء</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={period === 'weekly' ? 'default' : 'outline'}
            onClick={() => setPeriod('weekly')}
            className="gap-2"
          >
            <Calendar className="w-4 h-4" />
            أسبوعي
          </Button>
          <Button
            variant={period === 'monthly' ? 'default' : 'outline'}
            onClick={() => setPeriod('monthly')}
            className="gap-2"
          >
            <Calendar className="w-4 h-4" />
            شهري
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">إجمالي المبيعات</p>
                <p className="text-2xl font-bold text-primary">
                  {totals.sales.toFixed(2)} ر.س
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">عدد المعاملات</p>
                <p className="text-2xl font-bold text-accent">{totals.transactions}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">متوسط المعاملة</p>
                <p className="text-2xl font-bold text-success">
                  {totals.avgTransaction.toFixed(2)} ر.س
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">دفع بالبطاقة</p>
                <p className="text-2xl font-bold text-foreground">
                  {totals.card} / {totals.transactions}
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <Card>
          <CardHeader>
            <CardTitle>المبيعات اليومية</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="date"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      direction: 'rtl',
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Bar
                    dataKey="sales"
                    name="المبيعات (ر.س)"
                    fill="hsl(var(--primary))"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Transactions Chart */}
        <Card>
          <CardHeader>
            <CardTitle>عدد المعاملات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="date"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      direction: 'rtl',
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="transactions"
                    name="المعاملات"
                    stroke="hsl(var(--accent))"
                    strokeWidth={3}
                    dot={{ fill: 'hsl(var(--accent))' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card>
          <CardHeader>
            <CardTitle>طرق الدفع</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentMethodData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {paymentMethodData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <Banknote className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">
                  نقداً: {totals.cash}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-accent" />
                <span className="text-sm text-muted-foreground">
                  بطاقة: {totals.card}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Reports;
