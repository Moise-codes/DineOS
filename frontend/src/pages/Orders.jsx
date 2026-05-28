import { useState } from 'react'
import { Search, Plus, Filter, Clock, DollarSign, X, ChevronDown } from 'lucide-react'
import { orders as initialOrders, menuItems } from '../data/mockData'
import StatusBadge from '../components/StatusBadge'

const statusFilters = ['all', 'pending', 'confirmed', 'preparing', 'ready', 'served', 'completed', 'cancelled']

export default function Orders() {
  const [orderList, setOrderList] = useState(initialOrders)
  const [activeFilter, setActiveFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showNewOrder, setShowNewOrder] = useState(false)

  const filtered = orderList.filter((order) => {
    const matchesFilter = activeFilter === 'all' || order.status === activeFilter
    const matchesSearch = order.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      (order.customerName && order.customerName.toLowerCase().includes(search.toLowerCase()))
    return matchesFilter && matchesSearch
  })

  const updateStatus = (id, status) => {
    setOrderList(orderList.map((o) => (o.id === id ? { ...o, status } : o)))
    if (selectedOrder?.id === id) setSelectedOrder({ ...selectedOrder, status })
  }

  const updatePayment = (id, paymentStatus, paymentMethod) => {
    setOrderList(orderList.map((o) => (o.id === id ? { ...o, paymentStatus, paymentMethod } : o)))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search orders..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white" />
        </div>
        <button onClick={() => setShowNewOrder(true)} className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
          <Plus size={18} />
          New Order
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {statusFilters.map((status) => {
          const count = status === 'all' ? orderList.length : orderList.filter((o) => o.status === status).length
          return (
            <button key={status} onClick={() => setActiveFilter(status)} className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${activeFilter === status ? 'bg-primary text-white shadow-sm' : 'bg-white text-text-secondary hover:bg-gray-100 border border-border'}`}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
              <span className={`text-xs px-1.5 py-0.5 rounded-md ${activeFilter === status ? 'bg-white/20' : 'bg-gray-100'}`}>{count}</span>
            </button>
          )
        })}
      </div>

      <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-gray-50/50">
                <th className="text-left py-3.5 px-5 text-xs font-semibold text-text-secondary uppercase tracking-wider">Order</th>
                <th className="text-left py-3.5 px-5 text-xs font-semibold text-text-secondary uppercase tracking-wider">Type</th>
                <th className="text-left py-3.5 px-5 text-xs font-semibold text-text-secondary uppercase tracking-wider">Items</th>
                <th className="text-left py-3.5 px-5 text-xs font-semibold text-text-secondary uppercase tracking-wider">Total</th>
                <th className="text-left py-3.5 px-5 text-xs font-semibold text-text-secondary uppercase tracking-wider">Status</th>
                <th className="text-left py-3.5 px-5 text-xs font-semibold text-text-secondary uppercase tracking-wider">Payment</th>
                <th className="text-left py-3.5 px-5 text-xs font-semibold text-text-secondary uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/50 transition-colors cursor-pointer" onClick={() => setSelectedOrder(order)}>
                  <td className="py-3.5 px-5">
                    <p className="text-sm font-semibold text-text-primary">{order.orderNumber}</p>
                    <p className="text-xs text-text-secondary mt-0.5">{order.table ? `Table ${order.table}` : order.customerName || '—'}</p>
                  </td>
                  <td className="py-3.5 px-5">
                    <span className="text-sm capitalize text-text-primary">{order.type}</span>
                  </td>
                  <td className="py-3.5 px-5">
                    <span className="text-sm text-text-primary">{order.items.length} items</span>
                  </td>
                  <td className="py-3.5 px-5">
                    <span className="text-sm font-bold text-text-primary">${order.total.toFixed(2)}</span>
                  </td>
                  <td className="py-3.5 px-5"><StatusBadge status={order.status} /></td>
                  <td className="py-3.5 px-5"><StatusBadge status={order.paymentStatus} /></td>
                  <td className="py-3.5 px-5" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                      className="text-xs border border-border rounded-lg px-2 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      {statusFilters.filter((s) => s !== 'all').map((s) => (
                        <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-16 text-text-secondary">
            <p className="font-medium">No orders found</p>
          </div>
        )}
      </div>

      {selectedOrder && <OrderDetail order={selectedOrder} onClose={() => setSelectedOrder(null)} onUpdatePayment={updatePayment} />}
      {showNewOrder && <NewOrderModal menuItems={menuItems} onClose={() => setShowNewOrder(false)} onSave={(order) => { setOrderList([order, ...orderList]); setShowNewOrder(false) }} />}
    </div>
  )
}

function OrderDetail({ order, onClose, onUpdatePayment }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div>
            <h2 className="text-lg font-bold text-text-primary">{order.orderNumber}</h2>
            <p className="text-sm text-text-secondary">{order.type} {order.table ? `• Table ${order.table}` : ''}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-text-secondary"><X size={20} /></button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-text-secondary mb-2">Items</h3>
            <div className="space-y-2">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-text-primary">{item.quantity}x {item.name}</p>
                    <StatusBadge status={item.status} />
                  </div>
                  <span className="text-sm font-bold text-text-primary">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-border pt-3 space-y-1">
            <div className="flex justify-between text-sm"><span className="text-text-secondary">Subtotal</span><span className="text-text-primary">${order.subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-text-secondary">Tax</span><span className="text-text-primary">${order.tax.toFixed(2)}</span></div>
            <div className="flex justify-between text-base font-bold"><span className="text-text-primary">Total</span><span className="text-primary">${order.total.toFixed(2)}</span></div>
          </div>
          {order.paymentStatus === 'unpaid' && (
            <div className="flex gap-2 pt-2">
              {['cash', 'card', 'mobile'].map((method) => (
                <button key={method} onClick={() => onUpdatePayment(order.id, 'paid', method)} className="flex-1 py-2.5 border border-border rounded-xl text-sm font-medium text-text-primary hover:bg-primary hover:text-white hover:border-primary transition-colors capitalize">
                  {method}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function NewOrderModal({ menuItems, onClose, onSave }) {
  const [type, setType] = useState('dine-in')
  const [table, setTable] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [cart, setCart] = useState([])

  const addToCart = (item) => {
    const existing = cart.find((c) => c.menuItemId === item.id)
    if (existing) {
      setCart(cart.map((c) => c.menuItemId === item.id ? { ...c, quantity: c.quantity + 1 } : c))
    } else {
      setCart([...cart, { menuItemId: item.id, name: item.name, quantity: 1, price: item.price, status: 'pending' }])
    }
  }

  const removeFromCart = (menuItemId) => {
    setCart(cart.filter((c) => c.menuItemId !== menuItemId))
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.09
  const total = subtotal + tax

  const handleSubmit = () => {
    if (cart.length === 0) return
    const order = {
      id: Date.now(),
      orderNumber: `ORD-${String(Date.now()).slice(-5)}`,
      table: type === 'dine-in' ? parseInt(table) || null : null,
      type,
      items: cart,
      subtotal,
      tax,
      total,
      status: 'pending',
      paymentStatus: 'unpaid',
      server: 'Admin',
      customerName,
      createdAt: new Date().toISOString(),
    }
    onSave(order)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="text-lg font-bold text-text-primary">New Order</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-text-secondary"><X size={20} /></button>
        </div>
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <div className="flex gap-2 mb-4">
              {['dine-in', 'takeaway', 'delivery'].map((t) => (
                <button key={t} onClick={() => setType(t)} className={`px-3 py-2 rounded-xl text-xs font-medium capitalize transition-colors ${type === t ? 'bg-primary text-white' : 'bg-gray-100 text-text-secondary hover:bg-gray-200'}`}>{t}</button>
              ))}
            </div>
            {type === 'dine-in' && (
              <input type="number" placeholder="Table #" value={table} onChange={(e) => setTable(e.target.value)} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            )}
            {type !== 'dine-in' && (
              <input type="text" placeholder="Customer name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            )}
            <h3 className="text-sm font-semibold text-text-primary mb-2">Menu</h3>
            <div className="space-y-1.5 max-h-60 overflow-y-auto">
              {menuItems.filter((i) => i.isAvailable).map((item) => (
                <button key={item.id} onClick={() => addToCart(item)} className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50 text-left transition-colors">
                  <div>
                    <p className="text-sm font-medium text-text-primary">{item.name}</p>
                    <p className="text-xs text-text-secondary">{item.category}</p>
                  </div>
                  <span className="text-sm font-semibold text-primary">${item.price.toFixed(2)}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-text-primary mb-2">Cart ({cart.length})</h3>
            {cart.length === 0 ? (
              <p className="text-sm text-text-secondary py-8 text-center">Add items from the menu</p>
            ) : (
              <>
                <div className="space-y-2 mb-4">
                  {cart.map((item) => (
                    <div key={item.menuItemId} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl">
                      <div>
                        <p className="text-sm font-medium text-text-primary">{item.quantity}x {item.name}</p>
                        <p className="text-xs text-text-secondary">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.menuItemId)} className="text-red-400 hover:text-red-600 p-1"><X size={14} /></button>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border pt-3 space-y-1 mb-4">
                  <div className="flex justify-between text-sm"><span className="text-text-secondary">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-text-secondary">Tax (9%)</span><span>${tax.toFixed(2)}</span></div>
                  <div className="flex justify-between font-bold"><span>Total</span><span className="text-primary">${total.toFixed(2)}</span></div>
                </div>
                <button onClick={handleSubmit} className="w-full py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-semibold transition-colors">Place Order</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
