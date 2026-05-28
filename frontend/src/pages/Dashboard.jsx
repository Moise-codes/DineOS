import {
  DollarSign,
  ShoppingBag,
  Clock,
  CheckCircle,
  TrendingUp,
  Users,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { dashboardStats, revenueData, categoryData, orders } from '../data/mockData'

function StatCard({ icon: Icon, label, value, change, changeType, color }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-border hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
          <Icon size={20} className="text-white" />
        </div>
        {change && (
          <div className={`flex items-center gap-1 text-xs font-semibold ${changeType === 'up' ? 'text-emerald-600' : 'text-red-500'}`}>
            {changeType === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {change}
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-text-primary mt-3">{value}</p>
      <p className="text-sm text-text-secondary mt-1">{label}</p>
    </div>
  )
}

export default function Dashboard() {
  const recentOrders = orders.slice(0, 5)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={DollarSign} label="Today's Revenue" value={`$${dashboardStats.todayRevenue.toLocaleString()}`} change="12.5%" changeType="up" color="bg-primary" />
        <StatCard icon={ShoppingBag} label="Total Orders" value={dashboardStats.todayOrders} change="8.2%" changeType="up" color="bg-secondary" />
        <StatCard icon={Clock} label="Pending Orders" value={dashboardStats.pendingOrders} change="3.1%" changeType="down" color="bg-warning" />
        <StatCard icon={CheckCircle} label="Completed" value={dashboardStats.completedOrders} change="15.3%" changeType="up" color="bg-success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-border">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-text-primary">Revenue Overview</h3>
              <p className="text-sm text-text-secondary mt-0.5">Last 7 days</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-emerald-600 font-semibold bg-emerald-50 px-3 py-1.5 rounded-lg">
              <TrendingUp size={16} />
              +12.5%
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}
                formatter={(value) => [`$${value}`, 'Revenue']}
              />
              <Bar dataKey="revenue" fill="#E85D2A" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
          <h3 className="text-base font-bold text-text-primary mb-1">Orders by Category</h3>
          <p className="text-sm text-text-secondary mb-4">Today's distribution</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                {categoryData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}%`, 'Share']} contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {categoryData.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-text-secondary">{cat.name}</span>
                </div>
                <span className="font-semibold text-text-primary">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-text-primary">Quick Stats</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Users size={18} className="text-blue-600" />
                </div>
                <span className="text-sm font-medium text-text-primary">Active Tables</span>
              </div>
              <span className="text-lg font-bold text-text-primary">{dashboardStats.activeTables}/{dashboardStats.totalTables}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-purple-100 flex items-center justify-center">
                  <CalendarDays size={18} className="text-purple-600" />
                </div>
                <span className="text-sm font-medium text-text-primary">Upcoming Reservations</span>
              </div>
              <span className="text-lg font-bold text-text-primary">{dashboardStats.upcomingReservations}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                  <DollarSign size={18} className="text-primary" />
                </div>
                <span className="text-sm font-medium text-text-primary">Avg. Order Value</span>
              </div>
              <span className="text-lg font-bold text-text-primary">${dashboardStats.avgOrderValue}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-text-primary">Recent Orders</h3>
            <a href="/orders" className="text-sm text-primary font-semibold hover:underline">View all</a>
          </div>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="text-sm font-semibold text-text-primary">{order.orderNumber}</p>
                  <p className="text-xs text-text-secondary mt-0.5">
                    {order.type === 'dine-in' ? `Table ${order.table}` : order.customerName || order.type}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-text-primary">${order.total.toFixed(2)}</p>
                  <span className={`text-xs font-semibold capitalize ${
                    order.status === 'completed' ? 'text-emerald-600' :
                    order.status === 'preparing' ? 'text-orange-600' :
                    order.status === 'ready' ? 'text-blue-600' : 'text-amber-600'
                  }`}>{order.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
