const statusStyles = {
  available: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  occupied: 'bg-red-50 text-red-700 ring-red-600/20',
  reserved: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  maintenance: 'bg-gray-100 text-gray-700 ring-gray-600/20',
  pending: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  confirmed: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  preparing: 'bg-orange-50 text-orange-700 ring-orange-600/20',
  ready: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  served: 'bg-teal-50 text-teal-700 ring-teal-600/20',
  completed: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  cancelled: 'bg-red-50 text-red-700 ring-red-600/20',
  paid: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  unpaid: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  seated: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  'no-show': 'bg-red-50 text-red-700 ring-red-600/20',
  active: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  inactive: 'bg-gray-100 text-gray-700 ring-gray-600/20',
  admin: 'bg-purple-50 text-purple-700 ring-purple-600/20',
  manager: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  waiter: 'bg-cyan-50 text-cyan-700 ring-cyan-600/20',
  chef: 'bg-orange-50 text-orange-700 ring-orange-600/20',
  cashier: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
}

export default function StatusBadge({ status }) {
  const style = statusStyles[status] || 'bg-gray-100 text-gray-700 ring-gray-600/20'
  return (
    <span className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 ring-inset capitalize ${style}`}>
      {status}
    </span>
  )
}
