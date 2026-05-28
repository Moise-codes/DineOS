export const menuItems = [
  { id: 1, name: 'Caesar Salad', description: 'Crispy romaine lettuce with parmesan and croutons', price: 12.99, category: 'appetizers', isAvailable: true, preparationTime: 10, isVegetarian: true, isVegan: false, isGlutenFree: false },
  { id: 2, name: 'Bruschetta', description: 'Toasted bread with tomato, basil, and garlic', price: 9.99, category: 'appetizers', isAvailable: true, preparationTime: 8, isVegetarian: true, isVegan: true, isGlutenFree: false },
  { id: 3, name: 'Soup of the Day', description: 'Chef\'s daily selection of fresh soup', price: 8.99, category: 'appetizers', isAvailable: true, preparationTime: 5, isVegetarian: false, isVegan: false, isGlutenFree: true },
  { id: 4, name: 'Grilled Salmon', description: 'Atlantic salmon with lemon butter sauce', price: 28.99, category: 'mains', isAvailable: true, preparationTime: 25, isVegetarian: false, isVegan: false, isGlutenFree: true },
  { id: 5, name: 'Ribeye Steak', description: '12oz USDA prime ribeye with herb butter', price: 38.99, category: 'mains', isAvailable: true, preparationTime: 30, isVegetarian: false, isVegan: false, isGlutenFree: true },
  { id: 6, name: 'Mushroom Risotto', description: 'Arborio rice with wild mushrooms and truffle oil', price: 22.99, category: 'mains', isAvailable: true, preparationTime: 20, isVegetarian: true, isVegan: false, isGlutenFree: true },
  { id: 7, name: 'Chicken Parmesan', description: 'Breaded chicken with marinara and mozzarella', price: 24.99, category: 'mains', isAvailable: true, preparationTime: 25, isVegetarian: false, isVegan: false, isGlutenFree: false },
  { id: 8, name: 'Margherita Pizza', description: 'Fresh mozzarella, tomato, basil on thin crust', price: 18.99, category: 'mains', isAvailable: true, preparationTime: 15, isVegetarian: true, isVegan: false, isGlutenFree: false },
  { id: 9, name: 'Tiramisu', description: 'Classic Italian coffee-flavored dessert', price: 10.99, category: 'desserts', isAvailable: true, preparationTime: 5, isVegetarian: true, isVegan: false, isGlutenFree: false },
  { id: 10, name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with molten center', price: 12.99, category: 'desserts', isAvailable: true, preparationTime: 15, isVegetarian: true, isVegan: false, isGlutenFree: false },
  { id: 11, name: 'Crème Brûlée', description: 'Classic vanilla custard with caramelized sugar', price: 11.99, category: 'desserts', isAvailable: false, preparationTime: 10, isVegetarian: true, isVegan: false, isGlutenFree: true },
  { id: 12, name: 'Sparkling Water', description: 'San Pellegrino 500ml', price: 4.99, category: 'beverages', isAvailable: true, preparationTime: 1, isVegetarian: true, isVegan: true, isGlutenFree: true },
  { id: 13, name: 'Fresh Lemonade', description: 'House-made lemonade with mint', price: 5.99, category: 'beverages', isAvailable: true, preparationTime: 3, isVegetarian: true, isVegan: true, isGlutenFree: true },
  { id: 14, name: 'Espresso', description: 'Double shot Italian espresso', price: 3.99, category: 'beverages', isAvailable: true, preparationTime: 2, isVegetarian: true, isVegan: true, isGlutenFree: true },
  { id: 15, name: 'Garlic Bread', description: 'Toasted bread with garlic butter and herbs', price: 6.99, category: 'sides', isAvailable: true, preparationTime: 8, isVegetarian: true, isVegan: false, isGlutenFree: false },
  { id: 16, name: 'Sweet Potato Fries', description: 'Crispy sweet potato fries with aioli', price: 7.99, category: 'sides', isAvailable: true, preparationTime: 10, isVegetarian: true, isVegan: true, isGlutenFree: true },
  { id: 17, name: "Chef's Special Pasta", description: 'Daily rotating pasta creation', price: 26.99, category: 'specials', isAvailable: true, preparationTime: 20, isVegetarian: false, isVegan: false, isGlutenFree: false },
  { id: 18, name: 'Lobster Thermidor', description: 'Whole lobster with creamy brandy sauce', price: 49.99, category: 'specials', isAvailable: false, preparationTime: 35, isVegetarian: false, isVegan: false, isGlutenFree: false },
]

export const tables = [
  { id: 1, number: 1, capacity: 2, status: 'available', location: 'indoor' },
  { id: 2, number: 2, capacity: 2, status: 'occupied', location: 'indoor' },
  { id: 3, number: 3, capacity: 4, status: 'available', location: 'indoor' },
  { id: 4, number: 4, capacity: 4, status: 'reserved', location: 'indoor' },
  { id: 5, number: 5, capacity: 6, status: 'available', location: 'indoor' },
  { id: 6, number: 6, capacity: 6, status: 'occupied', location: 'indoor' },
  { id: 7, number: 7, capacity: 2, status: 'available', location: 'outdoor' },
  { id: 8, number: 8, capacity: 4, status: 'available', location: 'outdoor' },
  { id: 9, number: 9, capacity: 8, status: 'available', location: 'private' },
  { id: 10, number: 10, capacity: 4, status: 'maintenance', location: 'bar' },
  { id: 11, number: 11, capacity: 2, status: 'occupied', location: 'outdoor' },
  { id: 12, number: 12, capacity: 6, status: 'reserved', location: 'indoor' },
]

export const orders = [
  { id: 1, orderNumber: 'ORD-00001', table: 2, type: 'dine-in', items: [{ menuItemId: 1, name: 'Caesar Salad', quantity: 1, price: 12.99, status: 'served' }, { menuItemId: 5, name: 'Ribeye Steak', quantity: 2, price: 38.99, status: 'preparing' }], subtotal: 90.97, tax: 8.19, total: 99.16, status: 'preparing', paymentStatus: 'unpaid', server: 'Mike Chen', customerName: '', createdAt: '2026-05-28T12:30:00' },
  { id: 2, orderNumber: 'ORD-00002', table: 6, type: 'dine-in', items: [{ menuItemId: 6, name: 'Mushroom Risotto', quantity: 1, price: 22.99, status: 'ready' }, { menuItemId: 13, name: 'Fresh Lemonade', quantity: 2, price: 5.99, status: 'served' }], subtotal: 34.97, tax: 3.15, total: 38.12, status: 'ready', paymentStatus: 'unpaid', server: 'Emily Davis', customerName: '', createdAt: '2026-05-28T12:45:00' },
  { id: 3, orderNumber: 'ORD-00003', table: null, type: 'takeaway', items: [{ menuItemId: 7, name: 'Chicken Parmesan', quantity: 1, price: 24.99, status: 'served' }, { menuItemId: 9, name: 'Tiramisu', quantity: 1, price: 10.99, status: 'served' }], subtotal: 35.98, tax: 3.24, total: 39.22, status: 'completed', paymentStatus: 'paid', paymentMethod: 'card', server: 'Mike Chen', customerName: 'John Smith', createdAt: '2026-05-28T11:15:00' },
  { id: 4, orderNumber: 'ORD-00004', table: 11, type: 'dine-in', items: [{ menuItemId: 4, name: 'Grilled Salmon', quantity: 1, price: 28.99, status: 'preparing' }, { menuItemId: 12, name: 'Sparkling Water', quantity: 1, price: 4.99, status: 'served' }], subtotal: 33.98, tax: 3.06, total: 37.04, status: 'preparing', paymentStatus: 'unpaid', server: 'Emily Davis', customerName: '', createdAt: '2026-05-28T13:00:00' },
  { id: 5, orderNumber: 'ORD-00005', table: null, type: 'delivery', items: [{ menuItemId: 8, name: 'Margherita Pizza', quantity: 2, price: 18.99, status: 'ready' }, { menuItemId: 15, name: 'Garlic Bread', quantity: 1, price: 6.99, status: 'ready' }], subtotal: 44.97, tax: 4.05, total: 49.02, status: 'ready', paymentStatus: 'paid', paymentMethod: 'mobile', server: 'Mike Chen', customerName: 'Sarah Williams', createdAt: '2026-05-28T13:15:00' },
  { id: 6, orderNumber: 'ORD-00006', table: 3, type: 'dine-in', items: [{ menuItemId: 2, name: 'Bruschetta', quantity: 1, price: 9.99, status: 'pending' }], subtotal: 9.99, tax: 0.90, total: 10.89, status: 'pending', paymentStatus: 'unpaid', server: 'Mike Chen', customerName: '', createdAt: '2026-05-28T13:30:00' },
]

export const reservations = [
  { id: 1, customerName: 'Alice Brown', customerEmail: 'alice@email.com', customerPhone: '555-1001', date: '2026-05-29', time: '18:00', partySize: 2, table: 1, status: 'confirmed', specialRequests: '' },
  { id: 2, customerName: 'Bob Wilson', customerEmail: 'bob@email.com', customerPhone: '555-1002', date: '2026-05-29', time: '19:30', partySize: 4, table: 3, status: 'pending', specialRequests: 'Window seat preferred' },
  { id: 3, customerName: 'Carol White', customerEmail: '', customerPhone: '555-1003', date: '2026-05-29', time: '20:00', partySize: 6, table: null, status: 'pending', specialRequests: 'Birthday celebration, need cake' },
  { id: 4, customerName: 'David Lee', customerEmail: 'david@email.com', customerPhone: '555-1004', date: '2026-05-30', time: '12:00', partySize: 2, table: 7, status: 'confirmed', specialRequests: '' },
  { id: 5, customerName: 'Emma Garcia', customerEmail: 'emma@email.com', customerPhone: '555-1005', date: '2026-05-30', time: '19:00', partySize: 8, table: 9, status: 'confirmed', specialRequests: 'Anniversary dinner, champagne on arrival' },
  { id: 6, customerName: 'Frank Miller', customerEmail: '', customerPhone: '555-1006', date: '2026-05-28', time: '20:30', partySize: 3, table: null, status: 'no-show', specialRequests: '' },
]

export const staff = [
  { id: 1, name: 'Admin User', email: 'admin@dineos.com', role: 'admin', phone: '555-0100', isActive: true },
  { id: 2, name: 'Sarah Johnson', email: 'sarah@dineos.com', role: 'manager', phone: '555-0101', isActive: true },
  { id: 3, name: 'Mike Chen', email: 'mike@dineos.com', role: 'waiter', phone: '555-0102', isActive: true },
  { id: 4, name: 'Emily Davis', email: 'emily@dineos.com', role: 'waiter', phone: '555-0103', isActive: true },
  { id: 5, name: 'Carlos Garcia', email: 'carlos@dineos.com', role: 'chef', phone: '555-0104', isActive: true },
  { id: 6, name: 'Lisa Park', email: 'lisa@dineos.com', role: 'cashier', phone: '555-0105', isActive: true },
  { id: 7, name: 'James Rodriguez', email: 'james@dineos.com', role: 'waiter', phone: '555-0106', isActive: false },
  { id: 8, name: 'Anna Kim', email: 'anna@dineos.com', role: 'chef', phone: '555-0107', isActive: true },
]

export const dashboardStats = {
  todayRevenue: 2847.50,
  todayOrders: 42,
  pendingOrders: 8,
  completedOrders: 34,
  activeTables: 4,
  totalTables: 12,
  upcomingReservations: 5,
  avgOrderValue: 67.80,
}

export const revenueData = [
  { date: 'Mon', revenue: 2100, orders: 28 },
  { date: 'Tue', revenue: 2450, orders: 35 },
  { date: 'Wed', revenue: 1890, orders: 25 },
  { date: 'Thu', revenue: 2780, orders: 38 },
  { date: 'Fri', revenue: 3200, orders: 45 },
  { date: 'Sat', revenue: 3890, orders: 52 },
  { date: 'Sun', revenue: 2847, orders: 42 },
]

export const categoryData = [
  { name: 'Appetizers', value: 18, color: '#E85D2A' },
  { name: 'Mains', value: 42, color: '#1B2A4A' },
  { name: 'Desserts', value: 15, color: '#F5A623' },
  { name: 'Beverages', value: 20, color: '#22C55E' },
  { name: 'Sides', value: 5, color: '#8B5CF6' },
]
