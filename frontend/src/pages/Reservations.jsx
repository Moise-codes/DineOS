import { useState } from 'react'
import { Search, Plus, Calendar, Clock, Users, Phone, Mail, X, Edit2, Trash2 } from 'lucide-react'
import { reservations as initialReservations } from '../data/mockData'
import StatusBadge from '../components/StatusBadge'

const statusFilters = ['all', 'pending', 'confirmed', 'seated', 'completed', 'cancelled', 'no-show']

export default function Reservations() {
  const [reservationList, setReservationList] = useState(initialReservations)
  const [activeFilter, setActiveFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editRes, setEditRes] = useState(null)

  const filtered = reservationList.filter((r) => {
    const matchesFilter = activeFilter === 'all' || r.status === activeFilter
    const matchesSearch = r.customerName.toLowerCase().includes(search.toLowerCase()) || r.customerPhone.includes(search)
    return matchesFilter && matchesSearch
  })

  const updateStatus = (id, status) => {
    setReservationList(reservationList.map((r) => (r.id === id ? { ...r, status } : r)))
  }

  const deleteRes = (id) => {
    setReservationList(reservationList.filter((r) => r.id !== id))
  }

  const openEdit = (res) => { setEditRes(res); setShowModal(true) }
  const openAdd = () => { setEditRes(null); setShowModal(true) }

  const handleSave = (data) => {
    if (editRes) {
      setReservationList(reservationList.map((r) => (r.id === editRes.id ? { ...r, ...data } : r)))
    } else {
      setReservationList([...reservationList, { ...data, id: Date.now(), status: 'pending' }])
    }
    setShowModal(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search reservations..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white" />
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
          <Plus size={18} /> New Reservation
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {statusFilters.map((status) => (
          <button key={status} onClick={() => setActiveFilter(status)} className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors capitalize ${activeFilter === status ? 'bg-primary text-white shadow-sm' : 'bg-white text-text-secondary hover:bg-gray-100 border border-border'}`}>
            {status}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((res) => (
          <div key={res.id} className="bg-white rounded-2xl border border-border shadow-sm hover:shadow-md transition-all p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-bold text-text-primary">{res.customerName}</h3>
                <StatusBadge status={res.status} />
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(res)} className="p-1.5 rounded-lg hover:bg-gray-100 text-text-secondary"><Edit2 size={14} /></button>
                <button onClick={() => deleteRes(res.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-400"><Trash2 size={14} /></button>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <Calendar size={14} className="flex-shrink-0 text-primary" />
                <span>{new Date(res.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <Clock size={14} className="flex-shrink-0 text-primary" />
                <span>{res.time}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <Users size={14} className="flex-shrink-0 text-primary" />
                <span>{res.partySize} guests</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <Phone size={14} className="flex-shrink-0 text-primary" />
                <span>{res.customerPhone}</span>
              </div>
              {res.customerEmail && (
                <div className="flex items-center gap-2 text-sm text-text-secondary">
                  <Mail size={14} className="flex-shrink-0 text-primary" />
                  <span className="truncate">{res.customerEmail}</span>
                </div>
              )}
            </div>

            {res.specialRequests && (
              <div className="p-3 bg-amber-50 rounded-xl mb-4">
                <p className="text-xs font-medium text-amber-800">Special Request:</p>
                <p className="text-sm text-amber-700 mt-0.5">{res.specialRequests}</p>
              </div>
            )}

            {res.table && (
              <div className="text-xs text-text-secondary mb-3">Table {res.table} assigned</div>
            )}

            <div className="flex gap-2 pt-3 border-t border-border">
              <select
                value={res.status}
                onChange={(e) => updateStatus(res.id, e.target.value)}
                className="flex-1 text-xs border border-border rounded-lg px-2 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {statusFilters.filter((s) => s !== 'all').map((s) => (
                  <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-text-secondary">
          <p className="font-medium">No reservations found</p>
        </div>
      )}

      {showModal && <ReservationModal reservation={editRes} onSave={handleSave} onClose={() => setShowModal(false)} />}
    </div>
  )
}

function ReservationModal({ reservation, onSave, onClose }) {
  const [formData, setFormData] = useState({
    customerName: reservation?.customerName || '',
    customerEmail: reservation?.customerEmail || '',
    customerPhone: reservation?.customerPhone || '',
    date: reservation?.date || '',
    time: reservation?.time || '',
    partySize: reservation?.partySize || 2,
    table: reservation?.table || '',
    specialRequests: reservation?.specialRequests || '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({ ...formData, partySize: parseInt(formData.partySize), table: formData.table ? parseInt(formData.table) : null })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="text-lg font-bold text-text-primary">{reservation ? 'Edit Reservation' : 'New Reservation'}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-text-secondary"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">Guest Name</label>
            <input type="text" required value={formData.customerName} onChange={(e) => setFormData({ ...formData, customerName: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Phone</label>
              <input type="tel" required value={formData.customerPhone} onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Email</label>
              <input type="email" value={formData.customerEmail} onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Date</label>
              <input type="date" required value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Time</label>
              <input type="time" required value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Party Size</label>
              <input type="number" min="1" required value={formData.partySize} onChange={(e) => setFormData({ ...formData, partySize: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Table #</label>
              <input type="number" value={formData.table} onChange={(e) => setFormData({ ...formData, table: e.target.value })} placeholder="Auto" className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">Special Requests</label>
            <textarea value={formData.specialRequests} onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })} rows={2} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2.5 border border-border rounded-xl text-sm font-medium text-text-secondary hover:bg-gray-50 transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-semibold transition-colors">{reservation ? 'Update' : 'Create'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
