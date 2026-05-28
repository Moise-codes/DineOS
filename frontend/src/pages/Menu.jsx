import { useState } from 'react'
import { Search, Plus, Filter, Leaf, Wheat, Edit2, Trash2, Eye, EyeOff, X } from 'lucide-react'
import { menuItems as initialMenu } from '../data/mockData'
import StatusBadge from '../components/StatusBadge'

const categories = ['all', 'appetizers', 'mains', 'desserts', 'beverages', 'sides', 'specials']

export default function Menu() {
  const [items, setItems] = useState(initialMenu)
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editItem, setEditItem] = useState(null)

  const filtered = items.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || item.description.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const toggleAvailability = (id) => {
    setItems(items.map((i) => (i.id === id ? { ...i, isAvailable: !i.isAvailable } : i)))
  }

  const deleteItem = (id) => {
    setItems(items.filter((i) => i.id !== id))
  }

  const openEdit = (item) => {
    setEditItem(item)
    setShowModal(true)
  }

  const openAdd = () => {
    setEditItem(null)
    setShowModal(true)
  }

  const handleSave = (formData) => {
    if (editItem) {
      setItems(items.map((i) => (i.id === editItem.id ? { ...i, ...formData } : i)))
    } else {
      setItems([...items, { ...formData, id: Date.now() }])
    }
    setShowModal(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search menu items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
          />
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
          <Plus size={18} />
          Add Item
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat
                ? 'bg-primary text-white shadow-sm'
                : 'bg-white text-text-secondary hover:bg-gray-100 border border-border'
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <div key={item.id} className={`bg-white rounded-2xl border border-border shadow-sm hover:shadow-md transition-all overflow-hidden ${!item.isAvailable ? 'opacity-60' : ''}`}>
            <div className="h-2 bg-primary/80" />
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-bold text-text-primary">{item.name}</h3>
                  <p className="text-sm text-text-secondary mt-1 line-clamp-2">{item.description}</p>
                </div>
                <span className="text-lg font-bold text-primary ml-3">${item.price.toFixed(2)}</span>
              </div>

              <div className="flex items-center gap-2 mt-3 flex-wrap">
                <span className="text-xs bg-gray-100 text-text-secondary px-2.5 py-1 rounded-lg font-medium capitalize">{item.category}</span>
                <span className="text-xs bg-gray-100 text-text-secondary px-2.5 py-1 rounded-lg font-medium">{item.preparationTime} min</span>
                {item.isVegetarian && (
                  <span className="text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-lg font-medium flex items-center gap-1">
                    <Leaf size={12} /> Veg
                  </span>
                )}
                {item.isGlutenFree && (
                  <span className="text-xs bg-amber-50 text-amber-700 px-2.5 py-1 rounded-lg font-medium flex items-center gap-1">
                    <Wheat size={12} /> GF
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
                <StatusBadge status={item.isAvailable ? 'available' : 'maintenance'} />
                <div className="flex items-center gap-1">
                  <button onClick={() => toggleAvailability(item.id)} className="p-2 rounded-lg hover:bg-gray-100 text-text-secondary transition-colors" title={item.isAvailable ? 'Mark unavailable' : 'Mark available'}>
                    {item.isAvailable ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                  <button onClick={() => openEdit(item)} className="p-2 rounded-lg hover:bg-gray-100 text-text-secondary transition-colors">
                    <Edit2 size={16} />
                  </button>
                  <button onClick={() => deleteItem(item.id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-text-secondary">
          <UtensilsCrossed size={48} className="mx-auto mb-3 opacity-30" />
          <p className="font-medium">No menu items found</p>
          <p className="text-sm mt-1">Try adjusting your search or filters</p>
        </div>
      )}

      {showModal && <MenuModal item={editItem} onSave={handleSave} onClose={() => setShowModal(false)} />}
    </div>
  )
}

function UtensilsCrossed(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
      <path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8" /><path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c1.7 1.7 4.3 1.7 6 0" /><path d="m2 22 5.5-1.5L21.17 6.83a2.82 2.82 0 0 0-4-4L3.5 16.5Z" /><path d="m18 16 4 4" /><path d="m17 21 5-5" />
    </svg>
  )
}

function MenuModal({ item, onSave, onClose }) {
  const [formData, setFormData] = useState({
    name: item?.name || '',
    description: item?.description || '',
    price: item?.price || '',
    category: item?.category || 'appetizers',
    preparationTime: item?.preparationTime || 15,
    isAvailable: item?.isAvailable ?? true,
    isVegetarian: item?.isVegetarian || false,
    isVegan: item?.isVegan || false,
    isGlutenFree: item?.isGlutenFree || false,
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({ ...formData, price: parseFloat(formData.price) })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="text-lg font-bold text-text-primary">{item ? 'Edit Menu Item' : 'Add Menu Item'}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-text-secondary"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">Name</label>
            <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">Description</label>
            <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={2} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Price ($)</label>
              <input type="number" step="0.01" required value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Category</label>
              <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white">
                {['appetizers', 'mains', 'desserts', 'beverages', 'sides', 'specials'].map((c) => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">Prep Time (min)</label>
            <input type="number" value={formData.preparationTime} onChange={(e) => setFormData({ ...formData, preparationTime: parseInt(e.target.value) })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div className="flex gap-4 flex-wrap">
            {[['isVegetarian', 'Vegetarian'], ['isVegan', 'Vegan'], ['isGlutenFree', 'Gluten Free']].map(([key, label]) => (
              <label key={key} className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={formData[key]} onChange={(e) => setFormData({ ...formData, [key]: e.target.checked })} className="rounded border-gray-300 text-primary focus:ring-primary" />
                {label}
              </label>
            ))}
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2.5 border border-border rounded-xl text-sm font-medium text-text-secondary hover:bg-gray-50 transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-semibold transition-colors">
              {item ? 'Update' : 'Add Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
