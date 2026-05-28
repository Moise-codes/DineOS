import { useState } from 'react'
import { Plus, Users, MapPin, X, Edit2, Trash2 } from 'lucide-react'
import { tables as initialTables } from '../data/mockData'
import StatusBadge from '../components/StatusBadge'

const locations = ['all', 'indoor', 'outdoor', 'bar', 'private']

const statusColors = {
  available: 'border-emerald-300 bg-emerald-50',
  occupied: 'border-red-300 bg-red-50',
  reserved: 'border-amber-300 bg-amber-50',
  maintenance: 'border-gray-300 bg-gray-100',
}

const statusDots = {
  available: 'bg-emerald-500',
  occupied: 'bg-red-500',
  reserved: 'bg-amber-500',
  maintenance: 'bg-gray-400',
}

export default function Tables() {
  const [tableList, setTableList] = useState(initialTables)
  const [activeLocation, setActiveLocation] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [editTable, setEditTable] = useState(null)

  const filtered = tableList.filter((t) => activeLocation === 'all' || t.location === activeLocation)

  const updateStatus = (id, status) => {
    setTableList(tableList.map((t) => (t.id === id ? { ...t, status } : t)))
  }

  const deleteTable = (id) => {
    setTableList(tableList.filter((t) => t.id !== id))
  }

  const openEdit = (table) => { setEditTable(table); setShowModal(true) }
  const openAdd = () => { setEditTable(null); setShowModal(true) }

  const handleSave = (data) => {
    if (editTable) {
      setTableList(tableList.map((t) => (t.id === editTable.id ? { ...t, ...data } : t)))
    } else {
      setTableList([...tableList, { ...data, id: Date.now() }])
    }
    setShowModal(false)
  }

  const stats = {
    available: tableList.filter((t) => t.status === 'available').length,
    occupied: tableList.filter((t) => t.status === 'occupied').length,
    reserved: tableList.filter((t) => t.status === 'reserved').length,
    maintenance: tableList.filter((t) => t.status === 'maintenance').length,
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.entries(stats).map(([status, count]) => (
          <div key={status} className="bg-white rounded-xl p-4 border border-border shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <div className={`w-2.5 h-2.5 rounded-full ${statusDots[status]}`} />
              <span className="text-xs font-medium text-text-secondary uppercase">{status}</span>
            </div>
            <p className="text-2xl font-bold text-text-primary">{count}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex gap-2 overflow-x-auto">
          {locations.map((loc) => (
            <button key={loc} onClick={() => setActiveLocation(loc)} className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors capitalize ${activeLocation === loc ? 'bg-primary text-white shadow-sm' : 'bg-white text-text-secondary hover:bg-gray-100 border border-border'}`}>
              {loc}
            </button>
          ))}
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
          <Plus size={18} /> Add Table
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {filtered.map((table) => (
          <div key={table.id} className={`rounded-2xl border-2 p-5 transition-all hover:shadow-md ${statusColors[table.status]}`}>
            <div className="text-center">
              <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-text-primary">{table.number}</span>
              </div>
              <StatusBadge status={table.status} />
              <div className="flex items-center justify-center gap-1 mt-2 text-xs text-text-secondary">
                <Users size={12} />
                <span>{table.capacity} seats</span>
              </div>
              <div className="flex items-center justify-center gap-1 mt-1 text-xs text-text-secondary">
                <MapPin size={12} />
                <span className="capitalize">{table.location}</span>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-black/5">
              <select
                value={table.status}
                onChange={(e) => updateStatus(table.id, e.target.value)}
                className="w-full text-xs border border-border rounded-lg px-2 py-1.5 bg-white mb-2 focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {['available', 'occupied', 'reserved', 'maintenance'].map((s) => (
                  <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
              <div className="flex gap-1">
                <button onClick={() => openEdit(table)} className="flex-1 p-1.5 rounded-lg hover:bg-white/80 text-text-secondary transition-colors"><Edit2 size={14} className="mx-auto" /></button>
                <button onClick={() => deleteTable(table.id)} className="flex-1 p-1.5 rounded-lg hover:bg-red-100 text-red-400 transition-colors"><Trash2 size={14} className="mx-auto" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && <TableModal table={editTable} onSave={handleSave} onClose={() => setShowModal(false)} />}
    </div>
  )
}

function TableModal({ table, onSave, onClose }) {
  const [formData, setFormData] = useState({
    number: table?.number || '',
    capacity: table?.capacity || 2,
    status: table?.status || 'available',
    location: table?.location || 'indoor',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({ ...formData, number: parseInt(formData.number), capacity: parseInt(formData.capacity) })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="text-lg font-bold text-text-primary">{table ? 'Edit Table' : 'Add Table'}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-text-secondary"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">Table Number</label>
            <input type="number" required value={formData.number} onChange={(e) => setFormData({ ...formData, number: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">Capacity</label>
            <input type="number" required value={formData.capacity} onChange={(e) => setFormData({ ...formData, capacity: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">Location</label>
            <select value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
              {['indoor', 'outdoor', 'bar', 'private'].map((l) => (
                <option key={l} value={l}>{l.charAt(0).toUpperCase() + l.slice(1)}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2.5 border border-border rounded-xl text-sm font-medium text-text-secondary hover:bg-gray-50 transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-semibold transition-colors">{table ? 'Update' : 'Add'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
