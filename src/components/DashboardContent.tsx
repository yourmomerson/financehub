'use client';

import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card } from '@/components/ui/card';

const netWorthData = [
  { month: 'Jan', value: 5000 },
  { month: 'Feb', value: 5500 },
  { month: 'Mar', value: 6200 },
  { month: 'Apr', value: 7100 },
  { month: 'May', value: 6800 },
  { month: 'Jun', value: 8200 },
];

const spendingData = [
  { name: 'Food', value: 1200 },
  { name: 'Transport', value: 800 },
  { name: 'Entertainment', value: 600 },
  { name: 'Utilities', value: 400 },
  { name: 'Other', value: 300 },
];

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'];

export default function Dashboard() {
  return (
    <div className="flex-1 p-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6">
            <p className="text-sm text-slate-600 font-medium mb-2">Total Balance</p>
            <p className="text-3xl font-bold text-slate-900">$8,200</p>
            <p className="text-xs text-green-600 mt-2">+2.5% from last month</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-slate-600 font-medium mb-2">This Month Spending</p>
            <p className="text-3xl font-bold text-slate-900">$3,300</p>
            <p className="text-xs text-slate-500 mt-2">5 transactions</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-slate-600 font-medium mb-2">Budget Remaining</p>
            <p className="text-3xl font-bold text-slate-900">$4,700</p>
            <p className="text-xs text-slate-500 mt-2">58.7% of budget</p>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Net Worth Chart */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Net Worth Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={netWorthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Spending Distribution */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Spending by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={spendingData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {spendingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Recent Transactions */}
        <Card className="p-6 mt-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Transactions</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Description</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Category</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Amount</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { date: 'Nov 28', desc: 'Grocery Shopping', cat: 'Food', amount: '-$85.50' },
                  { date: 'Nov 27', desc: 'Uber Ride', cat: 'Transport', amount: '-$12.75' },
                  { date: 'Nov 26', desc: 'Salary Deposit', cat: 'Income', amount: '+$3,500.00' },
                  { date: 'Nov 25', desc: 'Netflix Subscription', cat: 'Entertainment', amount: '-$15.99' },
                  { date: 'Nov 24', desc: 'Electric Bill', cat: 'Utilities', amount: '-$120.00' },
                ].map((tx, i) => (
                  <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-sm text-slate-900">{tx.date}</td>
                    <td className="py-3 px-4 text-sm text-slate-900 font-medium">{tx.desc}</td>
                    <td className="py-3 px-4 text-sm text-slate-600">{tx.cat}</td>
                    <td className={`py-3 px-4 text-sm font-semibold text-right ${tx.amount.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {tx.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
