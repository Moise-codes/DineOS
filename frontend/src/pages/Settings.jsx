import { useState } from 'react'
import { Save, Store, Bell, Palette, Globe, Shield, Clock } from 'lucide-react'

export default function Settings() {
  const [activeTab, setActiveTab] = useState('general')
  const [saved, setSaved] = useState(false)

  const [general, setGeneral] = useState({
    restaurantName: 'DineOS Restaurant',
    address: '123 Culinary Street, Food City, FC 12345',
    phone: '(555) 123-4567',
    email: 'info@dineos.com',
    website: 'www.dineos.com',
    taxRate: '9',
    currency: 'USD',
  })

  const [hours, setHours] = useState({
    monday: { open: '11:00', close: '22:00', closed: false },
    tuesday: { open: '11:00', close: '22:00', closed: false },
    wednesday: { open: '11:00', close: '22:00', closed: false },
    thursday: { open: '11:00', close: '22:00', closed: false },
    friday: { open: '11:00', close: '23:00', closed: false },
    saturday: { open: '10:00', close: '23:00', closed: false },
    sunday: { open: '10:00', close: '21:00', closed: false },
  })

  const [notifications, setNotifications] = useState({
    newOrders: true,
    orderUpdates: true,
    reservations: true,
    lowStock: false,
    dailyReport: true,
    sound: true,
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const tabs = [
    { id: 'general', icon: Store, label: 'General' },
    { id: 'hours', icon: Clock, label: 'Hours' },
    { id: 'notifications', icon: Bell, label: 'Notifications' },
    { id: 'appearance', icon: Palette, label: 'Appearance' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab.id ? 'bg-primary text-white shadow-sm' : 'bg-white text-text-secondary hover:bg-gray-100 border border-border'}`}>
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
        {activeTab === 'general' && (
          <div className="space-y-5">
            <h3 className="text-base font-bold text-text-primary">Restaurant Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Restaurant Name</label>
                <input type="text" value={general.restaurantName} onChange={(e) => setGeneral({ ...general, restaurantName: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Phone</label>
                <input type="tel" value={general.phone} onChange={(e) => setGeneral({ ...general, phone: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Email</label>
                <input type="email" value={general.email} onChange={(e) => setGeneral({ ...general, email: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Website</label>
                <input type="text" value={general.website} onChange={(e) => setGeneral({ ...general, website: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-text-primary mb-1.5">Address</label>
                <input type="text" value={general.address} onChange={(e) => setGeneral({ ...general, address: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Tax Rate (%)</label>
                <input type="number" step="0.1" value={general.taxRate} onChange={(e) => setGeneral({ ...general, taxRate: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Currency</label>
                <select value={general.currency} onChange={(e) => setGeneral({ ...general, currency: e.target.value })} className="w-full px-3 py-2.5 border border-border rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'hours' && (
          <div className="space-y-5">
            <h3 className="text-base font-bold text-text-primary">Operating Hours</h3>
            <div className="space-y-3">
              {Object.entries(hours).map(([day, data]) => (
                <div key={day} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
                  <span className="w-28 text-sm font-medium text-text-primary capitalize">{day}</span>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={!data.closed} onChange={(e) => setHours({ ...hours, [day]: { ...data, closed: !e.target.checked } })} className="rounded border-gray-300 text-primary focus:ring-primary" />
                    Open
                  </label>
                  {!data.closed && (
                    <>
                      <input type="time" value={data.open} onChange={(e) => setHours({ ...hours, [day]: { ...data, open: e.target.value } })} className="px-2 py-1.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                      <span className="text-text-secondary">to</span>
                      <input type="time" value={data.close} onChange={(e) => setHours({ ...hours, [day]: { ...data, close: e.target.value } })} className="px-2 py-1.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                    </>
                  )}
                  {data.closed && <span className="text-sm text-red-500 font-medium">Closed</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-5">
            <h3 className="text-base font-bold text-text-primary">Notification Preferences</h3>
            <div className="space-y-3">
              {[
                ['newOrders', 'New Orders', 'Get notified when a new order is placed'],
                ['orderUpdates', 'Order Updates', 'Status changes on existing orders'],
                ['reservations', 'Reservations', 'New and updated reservations'],
                ['lowStock', 'Low Stock Alerts', 'When menu items are running low'],
                ['dailyReport', 'Daily Report', 'End-of-day summary report'],
                ['sound', 'Sound Alerts', 'Play sound for notifications'],
              ].map(([key, title, desc]) => (
                <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-text-primary">{title}</p>
                    <p className="text-xs text-text-secondary mt-0.5">{desc}</p>
                  </div>
                  <button
                    onClick={() => setNotifications({ ...notifications, [key]: !notifications[key] })}
                    className={`relative w-11 h-6 rounded-full transition-colors ${notifications[key] ? 'bg-primary' : 'bg-gray-300'}`}
                  >
                    <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${notifications[key] ? 'translate-x-5' : ''}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'appearance' && (
          <div className="space-y-5">
            <h3 className="text-base font-bold text-text-primary">Appearance</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { name: 'Light', desc: 'Clean and bright', active: true, colors: ['#FFFFFF', '#F3F4F6', '#E85D2A'] },
                { name: 'Dark', desc: 'Easy on the eyes', active: false, colors: ['#111827', '#1F2937', '#E85D2A'] },
                { name: 'System', desc: 'Match device setting', active: false, colors: ['#FFFFFF', '#111827', '#E85D2A'] },
              ].map((theme) => (
                <button key={theme.name} className={`p-4 rounded-xl border-2 text-left transition-all ${theme.active ? 'border-primary bg-primary/5' : 'border-border hover:border-gray-300'}`}>
                  <div className="flex gap-1.5 mb-3">
                    {theme.colors.map((c, i) => (
                      <div key={i} className="w-6 h-6 rounded-full border border-border" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                  <p className="text-sm font-semibold text-text-primary">{theme.name}</p>
                  <p className="text-xs text-text-secondary mt-0.5">{theme.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-end mt-6 pt-4 border-t border-border">
          <button onClick={handleSave} className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
            <Save size={16} />
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  )
}
