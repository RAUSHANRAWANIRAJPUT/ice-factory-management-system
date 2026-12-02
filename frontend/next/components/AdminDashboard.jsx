'use client';

import React from 'react';
import { useApp } from '../context/AppContext';
import Sidebar from './Sidebar';
import { ArrowLeft, CheckCircle, Clock, CloudDownload, Clock as ClockIcon, Error, Search, Plus, Edit, Trash, Export, PlusMinus,
  Eye, EyeOff, Filter, Sun, Moon, SettingsGear, Calendar, Bookmark, Palette, Package as PackageIcon,
  CreditCard, AlertTriangle, CalendarDays, Archive, TextSelection, Download } from 'lucide-react';

const AdminDashboard = () => {
  const { user, logout, notifications, productionRecords, setProductionRecords,
    freezingCycles, setFreezingCycles, inventory, setInventory, customers, setCustomers,
    orders, setOrders, dispatches, setDispatches, staff, setStaff, expenses, setExpenses,
    showToast } = useApp();

  // State for current tab
  const [currentTab, setCurrentTab] = React.useState('dashboard');

  // Handle tab navigation
  const handleTabClick = (tabId) => {
    setCurrentTab(tabId);
  };

  // Sidebar state
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

  // Side panel toggle
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Count calculations
  const totalProduction = productionRecords.reduce((sum, rec) => sum + rec.yieldTons, 0);
  const totalIceStock = inventory.reduce((sum, inv) => sum + (inv.availableStock * 0.02), 0);
  const activeFreezing = freezingCycles.filter(c => c.status === 'In Progress').length;
  const totalSalesToday = orders.filter(o => o.orderDate === '2026-11-30' && o.paymentStatus === 'Paid').reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrders = orders.filter(o => o.status === 'Pending').length;
  const totalCustomers = customers.length;

  // Low stock alerts
  const lowStockItems = inventory.filter(inv => inv.availableStock <= (inv.minThreshold || 0));

  // Recent activities mock data
  const recentActivities = [
    { id: 1, type: 'production', text: 'New production record added: 120 × 50kg Blocks', time: '2 min ago', user: 'Ramesh Kumar', status: 'success' },
    { id: 2, type: 'freezing', text: 'Freezing cycle FC-502 started: 150 × 25kg Blocks', time: '15 min ago', user: 'Suresh Patel', status: 'in-progress' },
    { id: 3, type: 'order', text: 'Order ORD-804 confirmed from Fresh Vegetable Market Union', time: '45 min ago', user: 'Admin', status: 'pending' },
    { id: 4, type: 'dispatch', text: 'DSP-902 delivered to Royal Seafood Exports', time: '2 hours ago', user: 'Mohan Das', status: 'completed' },
    { id: 5, type: 'stock', text: 'Low stock alert: Ice Cubes available: 1,250 (threshold: 300)', time: '3 hours ago', user: 'System', status: 'warning' }
  ];

  // Stock summary helpers
  const stockSummary = inventory.map(inv => ({
    blockSize: inv.blockSize,
    availableStock: inv.availableStock,
    unitPrice: inv.unitPrice,
    totalValue: inv.availableStock * inv.unitPrice,
    minThreshold: inv.minThreshold || 0
  }));

  return (
    <div className="relative min-h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Main Content */}
      <div className="flex-1 overflow-x-hidden overflow-y-auto px-6 pt-6 max-w-[1920px] mx-auto">

        {/* Top Bar */}
        <header className="flex items-center justify-between mb-6 px-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-navy-900 rounded-xl flex items-center justify-center">
              <Snowflake className="w-5 h-5 text-cyan-500" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-navy-900">Himalayan Ice Factory</h1>
              <p className="text-sm text-slate-400 capitalize capitalize">{user?.name}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="search"
                placeholder="Search..."
                className="pl-7 py-2 bg-slate-50 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
              />
            </div>
            <button
              onClick={toggleSidebar}
              className="p-2.5 rounded-xl hover:bg-navy-800/60 transition-colors hidden sm:block"
            >
              <ArrowLeft className="w-5 h-5 text-slate-300" />
            </button>
            <button
              onClick={logout}
              className="flex items-center space-x-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl text-sm font-medium border border-red-500/20 transition-all"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
            <button
              className="flex items-center space-x-2 px-4 py-2 bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-400 rounded-xl text-sm font-medium border border-cyan-500/30 transition-all"
            >
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 bg-red-500 rounded-full absolute -top-1 -right-1"></span>
              {notifications.length}
            </button>
          </div>
        </header>

        {/* Content Switcher */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">

          {/* Statistics Cards Row 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-500 uppercase tracking-wider mb-1">Today's Production</p>
                <p className="text-2xl font-bold text-navy-900">{totalProduction.toFixed(1)} Tons</p>
                <p className="text-sm text-slate-400">from {productionRecords.length} records today</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-navy-600 to-navy-800 rounded-xl flex items-center justify-center flex-shrink-0">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-500 uppercase tracking-wider mb-1">Total Ice Stock</p>
                <p className="text-2xl font-bold text-navy-900">{totalIceStock.toFixed(0)} Tons</p>
                <p className="text-sm text-slate-400">{inventory.length} block sizes tracked</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-500 uppercase tracking-wider mb-1">Active Freezing Cycles</p>
                <p className="text-2xl font-bold text-navy-900">{activeFreezing}</p>
                <p className="text-sm text-slate-400">{freezingCycles.filter(c => c.status === 'In Progress').length} running</p>
              </div>
            </div>
          </div>

        </div>

        {/* Statistics Cards Row 2 */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 mt-6">

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-6 h-6 text-white" />
                <small>/</small>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-500 uppercase tracking-wider mb-1">Today's Sales</p>
                <p className="text-2xl font-bold text-navy-900">{totalSalesToday.toLocaleString()} INR</p>
                <p className="text-sm text-slate-400">{orders.filter(o => o.orderDate === '2026-11-30').length} orders</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <ArrowDown className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-500 uppercase tracking-wider mb-1">Pending Orders</p>
                <p className="text-2xl font-bold text-navy-900">{pendingOrders}</p>
                <p className="text-sm text-slate-400">awaiting dispatch confirmation</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-600 to-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-500 uppercase tracking-wider mb-1">Total Customers</p>
                <p className="text-2xl font-bold text-navy-900">{totalCustomers}</p>
                <p className="text-sm text-slate-400">in system database</p>
              </div>
            </div>
          </div>

        </div>

        {/* Dashboard Content Areas */}
        <div className="mt-8 space-y-6">

          {/* Dashboard Overview - Production & Analytics */}
          {currentTab === 'dashboard' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Production Overview</h2>

              {/* Production vs Sales Chart */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Weekly Production & Sales</h3>
                <div className="h-64 w-full relative">
                  {/* Production Bar Chart */}
                  <svg className="h-full w-full" viewBox="0 0 800 200">
                    <rect x="50" y="100" width="50" height="100" fill="#163B5C" rx="3" ry="3" />
                    <rect x="120" y="75" width="50" height="125" fill="#163B5C" rx="3" ry="3" />
                    <rect x="190" y="50" width="50" height="150" fill="#163B5C" rx="3" ry="3" />
                    <rect x="260" y="125" width="50" height="75" fill="#163B5C" rx="3" ry="3" />
                    <rect x="330" y="100" width="50" height="100" fill="#163B5C" rx="3" ry="3" />
                    <rect x="400" y="150" width="50" height="50" fill="#163B5C" rx="3" ry="3" />
                    <rect x="470" y="75" width="50" height="125" fill="#163B5C" rx="3" ry="3" />
                    <rect x="540" y="125" width="50" height="75" fill="#163B5C" rx="3" ry="3" />
                    <rect x="610" y="100" width="50" height="100" fill="#163B5C" rx="3" ry="3" />
                    <rect x="680" y="150" width="50" height="50" fill="#163B5C" rx="3" ry="3" />
                    {/* Sales Line */}
                    <polyline points="50,150 120,125 190,100 260,175 330,150 400,200 470,175 540,150 610,200 680,175" fill="none" stroke="#E9A23B" stroke-width="3" />
                    {/* Y-axis labels */}
                    <text x="42" y="50" text-anchor="end" font-size="11" fill="slate-500">200 Tons</text>
                    <text x="42" y="150" text-anchor="end" font-size="11" fill="slate-500">100 Tons</text>
                    <text x="42" y="200" text-anchor="end" font-size="11" fill="slate-500">0 Tons</text>
                    {/* X-axis labels */}
                    <text x="80" y="215" text-anchor="middle" font-size="10" fill="slate-400">Mon</text>
                    <text x="150" y="215" text-anchor="middle" font-size="10" fill="slate-400">Tue</text>
                    <text x="220" y="215" text-anchor="middle" font-size="10" fill="slate-400">Wed</text>
                    <text x="290" y="215" text-anchor="middle" font-size="10" fill="slate-400">Thu</text>
                    <text x="360" y="215" text-anchor="middle" font-size="10" fill="slate-400">Fri</text>
                    <text x="430" y="215" text-anchor="middle" font-size="10" fill="slate-400">Sat</text>
                    <text x="500" y="215" text-anchor="middle" font-size="10" fill="slate-400">Sun</text>
                  </svg>
                  <div className="absolute top-3 left-3 text-xs text-slate-500">Production (Bars) / Sales (Line)</div>
                </div>
              </div>

              {/* Recent Orders Table */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                  <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Recent Orders</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-100">
                          <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Order ID</th>
                          <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Customer</th>
                          <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Block Size</th>
                          <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 5).map(order => (
                          <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                            <td className="text-xs font-medium py-3 px-3">{order.id}</td>
                            <td className="text-xs py-3 px-3 capitalize">{order.customerName}</td>
                            <td className="text-xs py-3 px-3 capitalize">{order.blockSize}</td>
                            <td className="text-xs py-3 px-3">
                              <span className={'px-2 py-0.5 rounded text-[10px] font-semibold ' + (order.status === 'Delivered' ? 'bg-green-100 text-green-800' : order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800')}>{order.status}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                  <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Customer Types</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Cold Storage &amp; Ice</span>
                      <span className="text-sm font-medium text-navy-600">28</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Fisheries &amp; Seafood</span>
                      <span className="text-sm font-medium text-navy-600">15</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Event Planners</span>
                      <span className="text-sm font-medium text-navy-600">8</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Vegetable Vendors</span>
                      <span className="text-sm font-medium text-navy-600">4</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Production History */}
          {currentTab === 'production' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Production History</h2>

              <div className="bg-white rounded-xl p-6 border border-slate-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Production Records</h3>
                  <button
                    onClick={() => showToast('Add production record feature - Coming Soon!', 'info')}
                    className="text-xs font-medium text-cyan-600 hover:underline"
                  >
                    Add New Record
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Production ID</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Date</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Block Size</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Qty (Blocks)</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Tank No.</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Yield (Tons)</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Staff</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {productionRecords.slice(0, 10).map(record => (
                        <tr key={record.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="text-xs font-medium py-3 px-3 capitalize">{record.id}</td>
                          <td className="text-xs py-3 px-3">{record.date}</td>
                          <td className="text-xs py-3 px-3 capitalize">{record.blockSize}</td>
                          <td className="text-xs py-3 px-3">{record.quantity}</td>
                          <td className="text-xs py-3 px-3 capitalize">{record.tankNo}</td>
                          <td className="text-xs py-3 px-3">{record.yieldTons}</td>
                          <td className="text-xs py-3 px-3 capitalize">{record.staff}</td>
                          <td className="text-xs py-3 px-3">
                            <span className={'px-2 py-0.5 rounded text-[10px] font-semibold ' + (record.status === 'Completed' ? 'bg-green-100 text-green-800' : record.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-700')}>{record.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Freezing Cycle Management */}
          {currentTab === 'freezing' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Freezing Cycle Management</h2>

              {/* Active Cycles Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Active Freezing Cycles</h3>

                <div className="space-y-3">
                  {freezingCycles.filter(c => c.status === 'In Progress').map(cycle => (
                    <div key={cycle.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100/50">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-navy-900 rounded-lg flex items-center justify-center shrink-0">
                          <Snowflake className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{cycle.blockSize}</p>
                          <p className="text-xs text-slate-500">Qty: {cycle.quantity}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className={'px-2.5 py-0.5 rounded text-[10px] font-medium ' + (cycle.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800')}>{cycle.status}</span>
                        <span className="text-xs text-slate-400">{cycle.tankNo}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Freezing Cycles Table */}
              <div className="mt-6 bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Freezing Cycle History</h3>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Cycle ID</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Block Size</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Qty</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Start Time</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Expected</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Actual</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Status</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Operator</th>
                      </tr>
                    </thead>
                    <tbody>
                      {freezingCycles.slice(0, 8).map(cycle => (
                        <tr key={cycle.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="text-xs font-medium py-3 px-3 capitalize">{cycle.id}</td>
                          <td className="text-xs py-3 px-3 capitalize">{cycle.blockSize}</td>
                          <td className="text-xs py-3 px-3">{cycle.quantity}</td>
                          <td className="text-xs py-3 px-3">{cycle.startTime}</td>
                          <td className="text-xs py-3 px-3">{cycle.expectedCompletion}</td>
                          <td className="text-xs py-3 px-3">{cycle.actualCompletion}</td>
                          <td className="text-xs py-3 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${cycle.status}`}>{cycle.status}</span>
                          </td>
                          <td className="text-xs py-3 px-3 capitalize">{cycle.operator}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Ice Stock / Inventory */}
          {currentTab === 'inventory' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Ice Stock / Inventory</h2>

              {/* Low Stock Alerts */}
              {lowStockItems.length > 0 && (
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100 mb-6">
                  <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">⚠️ Low Stock Alerts</h3>
                  <div className="space-y-3">
                    {lowStockItems.map(item => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center shrink-0">
                            <Error className="w-4 h-4 text-red-500" />
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">{item.blockSize}</p>
                            <p className="text-xs text-red-600">{item.availableStock} available (min threshold: {item.minThreshold})</p>
                          </div>
                        </div>
                        <div className="px-2 py-1 bg-red-100 rounded text-[10px] font-medium text-red-600">{item.availableStock * item.unitPrice} INR value</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Stock Summary Cards */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {inventory.map(item => (
                  <div key={item.id} className="bg-slate-50 rounded-xl p-4 border border-slate-100/50 hover:border-slate-200 transition-colors">
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">{item.blockSize}</p>
                    <p className="text-2xl font-bold text-navy-900">{item.availableStock}</p>
                    <p className="text-sm text-slate-500">Stocked</p>
                  </div>
                ))}
              </div>

              {/* Stock Table */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Stock Inventory Details</h3>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Block Size</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Available Stock</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Warehouse</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Unit Price</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Total Value</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Min Threshold</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inventory.map(item => (
                        <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="text-xs font-medium py-3 px-3 capitalize">{item.blockSize}</td>
                          <td className="text-xs py-3 px-3">{item.availableStock}</td>
                          <td className="text-xs py-3 px-3 capitalize">{item.warehouse}</td>
                          <td className="text-xs py-3 px-3">{item.unitPrice}</td>
                          <td className="text-xs py-3 px-3">{item.availableStock * item.unitPrice} INR</td>
                          <td className="text-xs py-3 px-3">{item.minThreshold || 0}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Sales Management */}
          {currentTab === 'sales' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Sales Management</h2>

              {/* Sales Summary */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-xl p-5 border border-slate-100">
                  <p className="text-sm text-slate-500 uppercase tracking-wider mb-1">Total Sales Today</p>
                  <p className="text-2xl font-bold text-navy-900">{totalSalesToday.toLocaleString()} INR</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-100">
                  <p className="text-sm text-slate-500 uppercase tracking-wider mb-1">Average Order Value</p>
                  <p className="text-2xl font-bold text-navy-900">14,250 INR</p>
                </div>
              </div>

              {/* Orders Table */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Today's Orders</h3>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Order ID</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Customer</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Block Size</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Qty</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Total</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Status</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Payment</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map(order => (
                        <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="text-xs font-medium py-3 px-3">{order.id}</td>
                          <td className="text-xs py-3 px-3 capitalize">{order.customerName}</td>
                          <td className="text-xs py-3 px-3 capitalize">{order.blockSize}</td>
                          <td className="text-xs py-3 px-3">{order.quantity}</td>
                          <td className="text-xs py-3 px-3">{order.totalAmount.toLocaleString()} INR</td>
                          <td className="text-xs py-3 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${order.status}`}>${order.status}</span>
                          </td>
                          <td className="text-xs py-3 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${order.paymentStatus}`}>${order.paymentStatus}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Customer Management */}
          {currentTab === 'customers' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Customer Management</h2>

              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Customer Directory</h3>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Customer ID</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Customer Name</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Phone</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Type</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Outstanding</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Credit Limit</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customers.map(customer => (
                        <tr key={customer.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="text-xs font-medium py-3 px-3 capitalize">{customer.id}</td>
                          <td className="text-xs py-3 px-3 capitalize">{customer.name}</td>
                          <td className="text-xs py-3 px-3">{customer.phone}</td>
                          <td className="text-xs py-3 px-3 capitalize">{customer.type}</td>
                          <td className="text-xs py-3 px-3">{customer.outstanding.toLocaleString()} INR</td>
                          <td className="text-xs py-3 px-3">{customer.creditLimit.toLocaleString()} INR</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Orders Management */}
          {currentTab === 'orders' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Orders Management</h2>

              {/* Orders Stats */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white rounded-xl p-3 border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Pending</p>
                  <p className="text-2xl font-bold text-navy-900">4</p>
                </div>
                <div className="bg-white rounded-xl p-3 border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Processing</p>
                  <p className="text-2xl font-bold text-navy-900">2</p>
                </div>
                <div className="bg-white rounded-xl p-3 border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Dispatched</p>
                  <p className="text-2xl font-bold text-navy-900">2</p>
                </div>
                <div className="bg-white rounded-xl p-3 border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Delivered</p>
                  <p className="text-2xl font-bold text-navy-900">1</p>
                </div>
              </div>

              {/* Orders Table */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Order Records</h3>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Order ID</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Customer</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Block Size</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Qty</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Amount</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Status</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Payment</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map(order => (
                        <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="text-xs font-medium py-3 px-3">{order.id}</td>
                          <td className="text-xs py-3 px-3 capitalize">{order.customerName}</td>
                          <td className="text-xs py-3 px-3 capitalize">{order.blockSize}</td>
                          <td className="text-xs py-3 px-3">{order.quantity}</td>
                          <td className="text-xs py-3 px-3">{order.totalAmount.toLocaleString()} INR</td>
                          <td className="text-xs py-3 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${order.status}`}>${order.status}</span>
                          </td>
                          <td className="text-xs py-3 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${order.paymentStatus}`}>${order.paymentStatus}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Dispatch Management */}
          {currentTab === 'dispatch' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Dispatch Management</h2>

              {/* Dispatch Stats */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white rounded-xl p-3 border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Today Dispatched</p>
                  <p className="text-2xl font-bold text-navy-900">2</p>
                </div>
                <div className="bg-white rounded-xl p-3 border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Out for Delivery</p>
                  <p className="text-2xl font-bold text-navy-900">1</p>
                </div>
                <div className="bg-white rounded-xl p-3 border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Delivered Today</p>
                  <p className="text-2xl font-bold text-navy-900">1</p>
                </div>
                <div className="bg-white rounded-xl p-3 border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Total Dispatches</p>
                  <p className="text-2xl font-bold text-navy-900">5</p>
                </div>
              </div>

              {/* Dispatch Table */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Dispatch Records</h3>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Dispatch ID</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Order ID</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Customer</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Qty</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Block Size</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Vehicle</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Driver</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dispatches.map(dispatch => (
                        <tr key={dispatch.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="text-xs font-medium py-3 px-3">{dispatch.id}</td>
                          <td className="text-xs py-3 px-3">{dispatch.orderId}</td>
                          <td className="text-xs py-3 px-3 capitalize">{dispatch.customerName}</td>
                          <td className="text-xs py-3 px-3">{dispatch.quantity}</td>
                          <td className="text-xs py-3 px-3 capitalize">{dispatch.blockSize}</td>
                          <td className="text-xs py-3 px-3">{dispatch.vehicleNo}</td>
                          <td className="text-xs py-3 px-3">{dispatch.driverName}</td>
                          <td className="text-xs py-3 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${dispatch.status}`}>${dispatch.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Staff Management */}
          {currentTab === 'staff' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Staff Management</h2>

              {/* Staff Stats */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white rounded-xl p-3 border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Active Staff</p>
                  <p className="text-2xl font-bold text-navy-900">4</p>
                </div>
                <div className="bg-white rounded-xl p-3 border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">On Shift</p>
                  <p className="text-2xl font-bold text-navy-900">3</p>
                </div>
              </div>

              {/* Staff Table */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Staff Roster</h3>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Staff ID</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Name</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Role</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Phone</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Shift</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Status</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Access</th>
                      </tr>
                    </thead>
                    <tbody>
                      {staff.map(s => (
                        <tr key={s.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="text-xs font-medium py-3 px-3 capitalize">{s.id}</td>
                          <td className="text-xs py-3 px-3 capitalize">{s.name}</td>
                          <td className="text-xs py-3 px-3 capitalize">{s.role}</td>
                          <td className="text-xs py-3 px-3">{s.phone}</td>
                          <td className="text-xs py-3 px-3 capitalize">{s.shift}</td>
                          <td className="text-xs py-3 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${s.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{s.status}</span>
                          </td>
                          <td className="text-xs py-3 px-3">
                            <span className="px-1 py-0.5 rounded text-[9px] font-medium bg-cyan-500/20 text-cyan-300">{s.accessModules.join(', ')}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Expenses Management */}
          {currentTab === 'expenses' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Expenses Management</h2>

              {/* Expense Categories Summary */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {expenses.map(exp => (
                  <div key={exp.id} className="bg-white rounded-xl p-4 border border-slate-100">
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">{exp.category}</p>
                    <p className="text-2xl font-bold text-navy-900">{exp.amount.toLocaleString()} INR</p>
                  </div>
                ))}
              </div>

              {/* Expenses Table */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Expense Records</h3>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Expense ID</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Category</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Amount</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Date</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Payment Method</th>
                      </tr>
                    </thead>
                    <tbody>
                      {expenses.map(exp => (
                        <tr key={exp.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="text-xs font-medium py-3 px-3">{exp.id}</td>
                          <td className="text-xs py-3 px-3 capitalize">{exp.category}</td>
                          <td className="text-xs py-3 px-3">{exp.amount.toLocaleString()} INR</td>
                          <td className="text-xs py-3 px-3">{exp.date}</td>
                          <td className="text-xs py-3 px-3 capitalize">{exp.paymentMethod}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Monthly Expense Summary */}
              <div className="mt-6 bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Monthly Expense Summary (Nov 2026)</h3>
                <div className="space-y-3">
                  <div className="flex items-between justify-between text-sm">
                    <span className="text-slate-500">Electricity &amp; Power</span>
                    <span className="font-medium text-navy-900">{expenses.find(e => e.category === 'Electricity &amp; Power')?.amount.toLocaleString()} INR</span>
                  </div>
                  <div className="flex items-between justify-between text-sm">
                    <span className="text-slate-500">Water Supply</span>
                    <span className="font-medium text-navy-900">{expenses.find(e => e.category === 'Water Supply')?.amount.toLocaleString()} INR</span>
                  </div>
                  <div className="flex items-between justify-between text-sm">
                    <span className="text-slate-500">Ammonia Gas Refill</span>
                    <span className="font-medium text-navy-900">{expenses.find(e => e.category === 'Ammonia Gas Refill')?.amount.toLocaleString()} INR</span>
                  </div>
                  <div className="flex items-between justify-between text-sm">
                    <span className="text-slate-500">Plant Maintenance</span>
                    <span className="font-medium text-navy-900">{expenses.find(e => e.category === 'Plant Maintenance')?.amount.toLocaleString()} INR</span>
                  </div>
                  <div className="flex items-end justify-between pt-3 border-t border-slate-100">
                    <span className="font-semibold text-navy-900">Total</span>
                    <span className="font-semibold text-navy-900">{expenses.reduce((sum, e) => sum + e.amount, 0).toLocaleString()} INR</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Reports & Analytics */}
          {currentTab === 'reports' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Reports & Analytics</h2>

              {/* Revenue & Profit Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                  <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Monthly Revenue</h3>
                  <div className="h-56 w-full bg-slate-100 rounded-xl">
                    <div className="h-full w-full bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl" style={{ width: '75%' }}></div>
                    <div className="absolute bottom-2 left-2 text-xs text-slate-500">₹1,42,500</div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                  <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Profit Margin</h3>
                  <div className="h-56 w-full bg-slate-100 rounded-xl">
                    <div className="h-full w-full bg-green-500 rounded-xl" style={{ width: '42%' }}></div>
                    <div className="absolute bottom-2 left-2 text-xs text-slate-500">42% Margin</div>
                  </div>
                </div>
              </div>

              {/* Reports Table */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Report Types</h3>

                <div className="grid grid-cols-2 gap-4">
                  <div className="group bg-slate-50 rounded-xl p-4 border border-slate-100/50 hover:border-slate-200 transition-colors cursor-pointer">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 group-hover:bg-navy-900/20 transition-colors rounded-xl flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-navy-600 group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Daily Production Report</p>
                        <p className="text-xs text-slate-500">Production volume, efficiency, downtime</p>
                      </div>
                    </div>
                  </div>
                  <div className="group bg-slate-50 rounded-xl p-4 border border-slate-100/50 hover:border-slate-200 transition-colors cursor-pointer">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 group-hover:bg-navy-900/20 transition-colors rounded-xl flex items-center justify-center">
                        <CalendarDays className="w-5 h-5 text-navy-600 group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Weekly Sales Report</p>
                        <p className="text-xs text-slate-500">Revenue trends, top customers, growth %</p>
                      </div>
                    </div>
                  </div>
                  <div className="group bg-slate-50 rounded-xl p-4 border border-slate-100/50 hover:border-slate-200 transition-colors cursor-pointer">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 group-hover:bg-navy-900/20 transition-colors rounded-xl flex items-center justify-center">
                        <Archive className="w-5 h-5 text-navy-600 group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Monthly Financial Report</p>
                        <p className="text-xs text-slate-500">Expenses, profit, ROI analysis</p>
                      </div>
                    </div>
                  </div>
                  <div className="group bg-slate-50 rounded-xl p-4 border border-slate-100/50 hover:border-slate-200 transition-colors cursor-pointer">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 group-hover:bg-navy-900/20 transition-colors rounded-xl flex items-center justify-center">
                        <Palette className="w-5 h-5 text-navy-600 group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Production Efficiency Report</p>
                        <p className="text-xs text-slate-500">Freezing cycles, yield rates, cycle times</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Export Buttons */}
                <div className="mt-6 flex gap-3">
                  <button className="flex-1 py-2.5 px-4 bg-navy-900 text-white rounded-xl text-sm font-medium hover:bg-navy-800 transition-all shadow-sm">
                    Export to PDF
                  </button>
                  <button className="flex-1 py-2.5 px-4 bg-cyan-600 text-white rounded-xl text-sm font-medium hover:bg-cyan-500 transition-all shadow-sm">
                    Export to Excel
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Settings */}
          {currentTab === 'settings' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">System Settings</h2>

              {/* Factory Profile */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100 mb-6">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Factory Profile</h3>

                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">Factory Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all" placeholder="Himalayan Ice Works" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">GST Number</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all" placeholder="27ABCDE1234F1Z5" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">Address</label>
                    <textarea rows={2} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none transition-all" placeholder="12 Industrial Estate, Sector 4, Mumbai - 400071" />
                  </div>
                  <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-medium py-3 px-4 rounded-xl shadow-lg shadow-blue-500/25 transition-all">
                    Update Factory Profile
                  </button>
                </form>
              </div>

              {/* System Preferences */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 border border-slate-100">
                  <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Notification Preferences</h4>

                  <div className="space-y-3">
                    <label className="flex items-center justify-between">
                      <span className="text-slate-600">Low Stock Alerts</span>
                      <input type="checkbox" checked className="w-5 h-5 rounded border-slate-400 focus:ring-cyan-500 cursor-pointer" />
                    </label>

                    <label className="flex items-center justify-between">
                      <span className="text-slate-600">New Order Notifications</span>
                      <input type="checkbox" checked className="w-5 h-5 rounded border-slate-400 focus:ring-cyan-500 cursor-pointer" />
                    </label>

                    <label className="flex items-center justify-between">
                      <span className="text-slate-600">Production Completion</span>
                      <input type="checkbox" checked className="w-5 h-5 rounded border-slate-400 focus:ring-cyan-500 cursor-pointer" />
                    </label>

                    <label className="flex items-center justify-between">
                      <span className="text-slate-600">Dispatch Updates</span>
                      <input type="checkbox" checked className="w-5 h-5 rounded border-slate-400 focus:ring-cyan-500 cursor-pointer" />
                    </label>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 border border-slate-100">
                  <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Security Settings</h4>

                  <p className="text-sm text-slate-500 mb-4">Password Security:</p>
                  <div className="grid grid-cols-3 gap-2">
                    <button className="py-1.5 px-2 text-[10px] font-semibold rounded text-green-600 bg-green-100">Strong</button>
                    <button className="py-1.5 px-2 text-[10px] font-semibold rounded text-orange-600 bg-orange-100">Medium</button>
                    <button className="py-1.5 px-2 text-[10px] font-semibold rounded text-red-600 bg-red-100">Weak</button>
                  </div>

                  <p className="text-xs text-slate-500 mt-3">Last password change: 2026-11-01</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
