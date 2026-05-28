import { useState } from 'react'
import { Search, Plus, Mail, Phone, X, Edit2, UserX, UserCheck } from 'lucide-react'
import { staff as initialStaff } from '../data/mockData'
import StatusBadge from '../components/StatusBadge'

const roleFilters = ['all', 'admin', 'manager', 'waiter', 'chef', 'cashier']

const roleIcons = {
  admin: '👑',
  manager: '📋',
  waiter: '🍽️',
  chef: '👨‍🍳',
  cashier: '💰',
}

export default function Staff() {
  const [staffList, setStaffList] = useState(initialStaff)
  const [activeRole, setActiveRole] = useState('all')
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editMember, setEditMember] = useState(null)

  const filtered = staffList.filter((s) => {
    const matchesRole = activeRole === 'all' || s.role === activeRole
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase())
    return matchesRole && matchesSearch
  })

  const toggleActive = (id) => {
    setStaffList(staffList.map((s) => (s.id === id ? { ...s, isActive: !s.isActive } : s)))
  }

  const openEdit = (member) => { setEditMember(member); setShowModal(true) }
  const openAdd = () => { setEditMember(null); setShowModal(true) }

  const handleSave = (data) => {
    if (editMember) {
      setStaffList(staffList.map((s) => (s.id === editMember.id ? { ...s, ...data } : s)))
    } else {
      setStaffList([...staffList, { ...data, id: Date.now(), isActive: true }])
    }
    setShowModal(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search staff..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white" />
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
          <Plus size={18} /> Add Staff
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {roleFilters.map((role) => (
          <button key={role} onClick={() => setActiveRole(role)} className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors capitalize ${activeRole === role ? 'bg-primary text-white shadow-sm' : 'bg-white text-text-secondary hover:bg-gray-100 border border-border'}`}>
            {role}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((member) => (
          <div key={member.id} className={`bg-white rounded-2xl border border-border shadow-sm hover:shadow-md transition-all overflow-hidden ${!member.isActive ? 'opacity-60' : ''}`}>
            <div className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-2xl">
                  {roleIcons[member.role] || '👤'}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-text-primary truncate">{member.name}</h3>
                  <div className="flex items-center gap-2 mt-1.5">
                    <StatusBadge status={member.role} />
                    <StatusBadge status={member.isActive ? 'active' : 'inactive'} />
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-text-secondary">
                  <Mail size={14} className="flex-shrink-0" />
                  <span className="truncate">{member.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-text-secondary">
                  <Phone size={14} className="flex-shrink-0" />
                  <span>{member.phone}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4 pt-3 border-t border-border">
                <button onClick={() => openEdit(member)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-medium text-text-secondary hover:bg-gray-100 transition-colors">
                  <Edit2 size={14} /> Edit
                </button>
                <button onClick={() => toggleActive(member.id)} className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-medium transition-colors ${member.isActive ? 'text-red-500 hover:bg-red-50' : 'text-emerald-600 hover:bg-emerald-50'}`}>
                  {member.isActive ? <><UserX size={14} /> Deactivate</> : <><UserCheck size={14} /> Activate</>}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-text-secondary">
          <p className="font-medium">No staff members found</p>
        </div>
      )}

      {showModal && <StaffModal member={editMember} onSave={handleSave} onClose={() => setShowModal(false)} />}
    </div>
  )
}

function StaffModal({ member, onSave, onClose }) {
  const [formData, setFormData] = useState({
    name: member?.name || '',
    email: member?.email || '',
    role: member?.role || 'waiter',
    phone: member?.phone || '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="text-lg font-bold text-text-primary">{member ? 'Edit Staff' : 'Add Staff'}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-text-secondary"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">Full Name</label>
            <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">Email</label>
            <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">Phone</label>
            <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">Role</label>
            <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
              {['admin', 'manager', 'waiter', 'chef', 'cashier'].map((r) => (
                <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2.5 border border-border rounded-xl text-sm font-medium text-text-secondary hover:bg-gray-50 transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-semibold transition-colors">{member ? 'Update' : 'Add'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
