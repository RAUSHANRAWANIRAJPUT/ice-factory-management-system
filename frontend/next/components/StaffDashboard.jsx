'use client';

import React from 'react';
import { useApp } from '../context/AppContext';
import Sidebar from './Sidebar';
import { LayoutDashboard, Factory, Timer, Package, ShoppingCart, Users, ClipboardList, Truck, UserCog, Receipt, BarChart3, Settings, LogOut, Search, Eye, EyeOff, Plus, Edit, Trash, CheckCircle, Clock as ClockIcon, AlertTriangle, Calendar, CalendarDays, Archive, Download, Export, ShieldCheck, Info, Calendar2, Users as UsersIcon, UserCog as UserCogIcon, MessageCircle, Check as CheckIcon, XCircle, Clock as AlertClock } from 'lucide-react';

const StaffDashboard = () => {
  const { user, logout, notifications, showToast } = useApp();

  // State for current tab
  const [currentTab, setCurrentTab] = React.useState('dashboard');

  // Handle tab navigation
  const handleTabClick = (tabId) => {
    setCurrentTab(tabId);
  };

  // Staff-specific state
  const [productionRecord, setProductionRecord] = React.useState({
    date: '2026-11-30',
    blockSize: '50kg Block',
    quantity: '',
    tankNo: ''
  });

  const [orders, setOrders] = React.useState([
    { id: 'STF-ORD-001', customer: 'Coastal Fisheries', blockSize: '50kg Block', quantity: 50, unitPrice: 180, total: 9000, status: 'Pending', dispatchStatus: 'Not Dispatched' },
    { id: 'STF-ORD-002', customer: 'Metro Cold Storage', blockSize: '25kg Block', quantity: 100, unitPrice: 95, total: 9500, status: 'Processing', dispatchStatus: 'Partially Dispatched' }
  ]);

  const [activeFreezing, setActiveFreezing] = React.useState({
    id: 'FC-STF-001',
    blockSize: '25kg Block',
    quantity: 150,
    tankNo: 'Tank 2',
    startTime: new Date().toLocaleTimeString(),
    expectedCompletion: '2026-11-30 15:30',
    actualCompletion: '',
    status: 'In Progress'
  });

  const [stock, setStock] = React.useState({
    '50kg Block': 420,
    '25kg Block': 650,
    '10kg Block': 880,
    'Ice Cubes (5kg)': 1220
  });

  const [myActivities, setMyActivities] = React.useState([
    { id: 1, text: 'Updated production record for 120 × 50kg Blocks', time: '10 min ago', type: 'production' },
    { id: 2, text: 'Started freezing cycle FC-502: 150 × 25kg Blocks', time: '45 min ago', type: 'freezing' },
    { id: 3, text: 'Updated ice stock: added 50 × 10kg Blocks', time: '2 hours ago', type: 'stock' },
    { id: 4, text: 'Recorded dispatch DSP-901 for Coastal Fisheries', time: '4 hours ago', type: 'dispatch' }
  ]);

  const handleSubmitProduction = (e) => {
    e.preventDefault();
    if (!productionRecord.quantity || productionRecord.quantity.trim() === '') {
      showToast('Please enter quantity', 'error');
      return;
    }
    showToast('Production record submitted successfully!', 'success');
    setProductionRecord({
      date: '2026-11-30',
      blockSize: '50kg Block',
      quantity: '',
      tankNo: ''
    });
  };

  const handleStartFreezing = () => {
    setActiveFreezing({
      id: 'FC-STF-' + Date.now(),
      blockSize: productionRecord.blockSize || '50kg Block',
      quantity: parseInt(productionRecord.quantity) || 100,
      tankNo: productionRecord.tankNo || 'Tank 1',
      startTime: new Date().toLocaleTimeString(),
      expectedCompletion: new Date(Date.now() + 8 * 60 * 60 * 1000).toLocaleString(),
      actualCompletion: '',
      status: 'In Progress'
    });
    showToast('Freezing cycle started!', 'success');
  };

  const handleCompleteFreezing = () => {
    setActiveFreezing({
      ...activeFreezing,
      actualCompletion: new Date().toLocaleTimeString(),
      status: 'Completed'
    });
    showToast('Freezing cycle completed and recorded!', 'success');
  };

  const handleUpdateStock = (action, blockSize, quantity) => {
    if (action === 'add') {
      setStock(prev => ({
        ...prev,
        [blockSize]: (prev[blockSize] || 0) + quantity
      }));
      showToast('Stock updated: added ' + quantity + ' ' + blockSize, 'success');
    } else if (action === 'deduct') {
      setStock(prev => ({
        ...prev,
        [blockSize]: Math.max(0, (prev[blockSize] || 0) - quantity)
      }));
      showToast('Stock deducted: ' + quantity + ' ' + blockSize, 'success');
    }
  };

  const handleEditOrder = (orderId) => {
    const order = orders.find(o => o.id === orderId);
    if (order) {
      showToast('Order edit feature - Coming Soon!', 'info');
    }
  };

  const handleDispatchOrder = (orderId) => {
    showToast('Dispatch initiated for order ' + orderId, 'success');
  };

  // Tab click handler
  const tabClick = (tabId) => {
    setCurrentTab(tabId);
  };

  return (
    <div className="relative min-h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar currentTab={currentTab} setCurrentTab={handleTabClick} />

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
              onClick={logout}
              className="flex items-center space-x-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl text-sm font-medium border border-red-500/20 transition-all"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </header>

        {/* Content Switcher */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">

          {/* Dashboard */}
          {currentTab === 'dashboard' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Staff Dashboard</h2>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-white rounded-xl p-5 border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Today's Production</p>
                  <p className="text-2xl font-bold text-navy-900">2 records</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Active Freezing</p>
                  <p className="text-2xl font-bold text-navy-900">{activeFreezing.status}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Ice Stock</p>
                  <p className="text-2xl font-bold text-navy-900">{Object.values(stock).reduce((a, b) => a + b, 0)} Blocks</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">My Orders</p>
                  <p className="text-2xl font-bold text-navy-900">{orders.length}</p>
                </div>
              </div>

              {/* Recent Activities */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">My Recent Activities</h3>

                <div className="space-y-3 max-h-80 overflow-y-auto">
                  {myActivities.map(activity => (
                    <div key={activity.id} className="flex items-start space-x-3 py-3 px-0 border-b border-slate-100 last:border-0">
                      <div className="w-8 h-8 bg-navy-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <AlertTriangle className="w-4 h-4 text-navy-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900 truncate">{activity.text}</p>
                        <p className="text-xs text-slate-400 truncate">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions - Staff Specific */}
              <div className="mt-6 bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Quick Actions</h3>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setCurrentTab('production')}
                    className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 hover:to-cyan-700 transition-all shadow-sm">
                    ➕ Add Production
                  </button>
                  <button
                    onClick={() => setCurrentTab('freezing')}
                    className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 hover:to-cyan-700 transition-all shadow-sm">
                    ❄️ Freezing Cycle
                  </button>
                  <button
                    onClick={() => setCurrentTab('inventory')}
                    className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 hover:to-cyan-700 transition-all shadow-sm">
                    📦 Update Stock
                  </button>
                  <button
                    onClick={() => setCurrentTab('orders')}
                    className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 hover:to-cyan-700 transition-all shadow-sm">
                    📋 Orders
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Add Production */}
          {currentTab === 'production' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Add Production Record</h2>

              <form onSubmit={handleSubmitProduction} className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100 max-w-md">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Production Date</label>
                    <input
                      type="date"
                      value={productionRecord.date}
                      onChange={(e) => setProductionRecord({ ...productionRecord, date: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Ice Block Size</label>
                    <select
                      value={productionRecord.blockSize}
                      onChange={(e) => setProductionRecord({ ...productionRecord, blockSize: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 appearance-none pl-8 pr-3 cursor-pointer"
                    >
                      <option value="50kg Block">50kg Block</option>
                      <option value="25kg Block">25kg Block</option>
                      <option value="10kg Block">10kg Block</option>
                      <option value="Ice Cubes (5kg)">Ice Cubes (5kg)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Quantity (Blocks)</label>
                    <input
                      type="number"
                      value={productionRecord.quantity}
                      onChange={(e) => setProductionRecord({ ...productionRecord, quantity: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
                      placeholder="Enter quantity"
                      min="1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Tank Number</label>
                    <input
                      type="text"
                      value={productionRecord.tankNo}
                      onChange={(e) => setProductionRecord({ ...productionRecord, tankNo: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
                      placeholder="e.g., Tank 1"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button type="submit" className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium py-3 px-4 rounded-xl shadow-lg shadow-blue-500/25 transition-all">
                    Record Production
                  </button>
                  <button type="button" onClick={() => setCurrentTab('dashboard')} className="flex-1 bg-slate-200 text-slate-600 font-medium py-3 px-4 rounded-xl transition-all hover:bg-slate-300">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Freezing Cycle */}
          {currentTab === 'freezing' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Freezing Cycle Management</h2>

              {/* Start New Freezing Cycle */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100 mb-6 max-w-md">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Start New Freezing Cycle</h3>

                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Select Block Size</label>
                    <select
                      value={productionRecord.blockSize}
                      onChange={(e) => setProductionRecord({ ...productionRecord, blockSize: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 appearance-none pl-8 pr-3 cursor-pointer"
                    >
                      <option value="50kg Block">50kg Block</option>
                      <option value="25kg Block">25kg Block</option>
                      <option value="10kg Block">10kg Block</option>
                      <option value="Ice Cubes (5kg)">Ice Cubes (5kg)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Quantity</label>
                    <input
                      type="number"
                      value={productionRecord.quantity}
                      onChange={(e) => setProductionRecord({ ...productionRecord, quantity: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
                      placeholder="Enter quantity"
                      min="1"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Tank Number</label>
                    <input
                      type="text"
                      value={productionRecord.tankNo}
                      onChange={(e) => setProductionRecord({ ...productionRecord, tankNo: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
                      placeholder="e.g., Tank 1"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={handleStartFreezing}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium py-3 px-4 rounded-xl shadow-lg shadow-blue-500/25 transition-all">
                      Start Freezing Cycle
                    </button>
                    <button type="button" onClick={() => setCurrentTab('dashboard')} className="flex-1 bg-slate-200 text-slate-600 font-medium py-3 px-4 rounded-xl transition-all hover:bg-slate-300">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>

              {/* Active Freezing Cycle Monitor */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100 mb-6">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Active Freezing Cycle</h3>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-900">{activeFreezing.blockSize}</p>
                    <p className="text-xs text-slate-500">Qty: {activeFreezing.quantity} blocks</p>
                    <p className="text-xs text-slate-500">Tank: {activeFreezing.tankNo}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-navy-900">{activeFreezing.status}</p>
                    <p className="text-xs text-slate-400">{activeFreezing.startTime}</p>
                  </div>
                </div>

                {activeFreezing.status === 'In Progress' && (
                  <>
                  <div className="mt-4">
                    <p className="text-sm text-slate-500 mb-2">Expected Completion</p>
                    <p className="font-medium text-navy-900">{activeFreezing.expectedCompletion}</p>
                  </div>
                  <button
                    onClick={handleCompleteFreezing}
                    className="mt-3 w-full bg-green-600 text-white font-medium py-2.5 px-4 rounded-xl shadow-sm shadow-green-500/25 transition-all hover:bg-green-700">
                    Mark as Completed
                  </button>
                  </>
                )}
              </div>

              {/* Freezing Cycle History */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Recent Freezing Cycles</h3>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Cycle ID</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Block Size</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Qty</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Start</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Expected</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Actual</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { id: 'FC-STF-001', blockSize: '25kg Block', quantity: 150, startTime: '2026-11-30 08:30', expectedCompletion: '2026-11-30 15:30', actualCompletion: '', status: 'In Progress' },
                        { id: 'FC-STF-002', blockSize: '10kg Block', quantity: 300, startTime: '2026-11-30 02:00', expectedCompletion: '2026-11-30 08:00', actualCompletion: '2026-11-30 08:15', status: 'Completed' },
                        { id: 'FC-STF-003', blockSize: '50kg Block', quantity: 120, startTime: '2026-11-29 20:00', expectedCompletion: '2026-11-30 04:00', actualCompletion: '2026-11-30 04:10', status: 'Completed' }
                      ].map(cycle => (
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
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Update Ice Stock */}
          {currentTab === 'inventory' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Update Ice Stock</h2>

              {/* Stock Display */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { size: '50kg Block', stock: stock['50kg Block'] || 0 },
                  { size: '25kg Block', stock: stock['25kg Block'] || 0 },
                  { size: '10kg Block', stock: stock['10kg Block'] || 0 },
                  { size: 'Ice Cubes (5kg)', stock: stock['Ice Cubes (5kg)'] || 0 }
                ].map(item => (
                  <div key={item.size} className="bg-white rounded-xl p-5 border border-slate-100 text-center">
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">{item.size}</p>
                    <p className="text-3xl font-bold text-navy-900">{item.stock}</p>
                    <p className="text-sm text-slate-400">Blocks Available</p>
                  </div>
                ))}
              </div>

              {/* Stock Update Form */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100 max-w-md">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Stock Adjustment</h3>

                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Block Size</label>
                    <select
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 appearance-none pl-8 pr-3 cursor-pointer"
                    >
                      <option value="50kg Block">50kg Block</option>
                      <option value="25kg Block">25kg Block</option>
                      <option value="10kg Block">10kg Block</option>
                      <option value="Ice Cubes (5kg)">Ice Cubes (5kg)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Quantity</label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
                      placeholder="Enter quantity"
                      min="1"
                    />
                  </div>

                  <div className="flex items-end space-x-3">
                    <button
                      type="button"
                      onClick={() => handleUpdateStock('add', '50kg Block', 50)}
                      className="flex-1 bg-green-600 text-white font-medium py-2.5 px-4 rounded-xl shadow-sm shadow-green-500/25 transition-all hover:bg-green-700">
                      Add Stock
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateStock('deduct', '50kg Block', 25)}
                      className="flex-1 bg-navy-600 text-white font-medium py-2.5 px-4 rounded-xl shadow-sm shadow-navy-500/25 transition-all hover:bg-navy-700">
                      Deduct Stock
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Orders */}
          {currentTab === 'orders' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">My Orders</h2>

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
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Dispatch</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map(order => (
                        <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="text-xs font-medium py-3 px-3">{order.id}</td>
                          <td className="text-xs py-3 px-3 capitalize">{order.customer}</td>
                          <td className="text-xs py-3 px-3 capitalize">{order.blockSize}</td>
                          <td className="text-xs py-3 px-3">{order.quantity}</td>
                          <td className="text-xs py-3 px-3">{order.total.toLocaleString()} INR</td>
                          <td className="text-xs py-3 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${order.status}`}>${order.status}</span>
                          </td>
                          <td className="text-xs py-3 px-3">
                            <button
                              onClick={() => handleDispatchOrder(order.id)}
                              className="px-2 py-1 bg-cyan-600/20 text-cyan-300 rounded text-[9px] font-semibold hover:bg-cyan-500 transition-all text-xs"
                            >
                              Dispatch
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Dispatch */}
          {currentTab === 'dispatch' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Dispatch Management</h2>

              {/* Dispatch Form */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100 mb-6 max-w-md">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Create Dispatch Record</h3>

                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Select Order</label>
                    <select
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 appearance-none pl-8 pr-3 cursor-pointer"
                    >
                      <option value="STF-ORD-001">STF-ORD-001 - Coastal Fisheries (50kg Block × 50)</option>
                      <option value="STF-ORD-002">STF-ORD-002 - Metro Cold Storage (25kg Block × 100)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Quantity Dispatched</label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
                      placeholder="Enter quantity"
                      min="1"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-1">Vehicle Number</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
                        placeholder="KA-01-HH-4521"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-1">Driver Name</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
                        placeholder="Mohan Das"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium py-3 px-4 rounded-xl shadow-lg shadow-blue-500/25 transition-all">
                      Record Dispatch
                    </button>
                    <button type="button" onClick={() => setCurrentTab('orders')} className="flex-1 bg-slate-200 text-slate-600 font-medium py-3 px-4 rounded-xl transition-all hover:bg-slate-300">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>

              {/* Dispatch History */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Dispatch History</h3>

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
                      {[
                        { id: 'DSP-901', orderId: 'STF-ORD-001', customer: 'Coastal Fisheries', quantity: 50, blockSize: '50kg Block', vehicleNo: 'KA-01-HH-4521', driverName: 'Mohan Das', status: 'Dispatched' },
                        { id: 'DSP-902', orderId: 'STF-ORD-002', customer: 'Metro Cold Storage', quantity: 80, blockSize: '25kg Block', vehicleNo: 'KA-05-MK-8899', driverName: 'Rajesh G.', status: 'Partially Dispatched' }
                      ].map(d => (
                        <tr key={d.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="text-xs font-medium py-3 px-3">{d.id}</td>
                          <td className="text-xs py-3 px-3">{d.orderId}</td>
                          <td className="text-xs py-3 px-3 capitalize">{d.customer}</td>
                          <td className="text-xs py-3 px-3">{d.quantity}</td>
                          <td className="text-xs py-3 px-3 capitalize">{d.blockSize}</td>
                          <td className="text-xs py-3 px-3">{d.vehicleNo}</td>
                          <td className="text-xs py-3 px-3">{d.driverName}</td>
                          <td className="text-xs py-3 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${d.status}`}>{d.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* My Activities */}
          {currentTab === 'activities' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">My Activities</h2>

              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Activity Log</h3>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Time</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Activity</th>
                        <th className="text-left text-xs font-medium text-slate-500 py-3 px-3">Type</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myActivities.map(activity => (
                        <tr key={activity.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="text-xs py-3 px-3 capitalize capitalize first:capitalize">{activity.time}</td>
                          <td className="text-xs py-3 px-3 capitalize capitalize first:capitalize">{activity.text}</td>
                          <td className="text-xs py-3 px-3">
                            <span className={'px-2 py-0.5 rounded text-[9px] font-medium bg-navy-50 text-navy-600 ' + (activity.type === 'production' ? 'bg-blue-50 text-blue-600' : activity.type === 'freezing' ? 'bg-cyan-50 text-cyan-600' : activity.type === 'stock' ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-50 text-gray-400')}>{activity.type}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Profile */}
          {currentTab === 'profile' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Profile</h2>

              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100 max-w-md">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-navy-900 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Snowflake className="w-8 h-8 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold text-navy-900">Ramesh Kumar</h3>
                  <p className="text-slate-500">Plant Operator</p>
                </div>

                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all" value="Ramesh Kumar" readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Role</label>
                    <select
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 appearance-none pl-8 pr-3 cursor-pointer"
                    >
                      <option value="Plant Operator">Plant Operator</option>
                      <option value="Shift Supervisor">Shift Supervisor</option>
                      <option value="Freezing Technician">Freezing Technician</option>
                      <option value="Dispatch Driver">Dispatch Driver</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all" value="+91 99001 12233" readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Shift</label>
                    <select
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 appearance-none pl-8 pr-3 cursor-pointer"
                    >
                      <option value="Morning (6AM - 2PM)">Morning (6AM - 2PM)</option>
                      <option value="Night (10PM - 6AM)">Night (10PM - 6AM)</option>
                      <option value="General">General</option>
                    </select>
                  </div>

                  <div className="flex gap-3">
                    <button type="button" onClick={() => showToast('Profile updated successfully!', 'success')} className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium py-3 px-4 rounded-xl shadow-lg shadow-blue-500/25 transition-all">
                      Update Profile
                    </button>
                    <button type="button" onClick={() => setCurrentTab('dashboard')} className="flex-1 bg-slate-200 text-slate-600 font-medium py-3 px-4 rounded-xl transition-all hover:bg-slate-300">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Settings */}
          {currentTab === 'settings' && (
            <div>
              <h2 className="text-lg font-semibold text-navy-900 uppercase tracking-wider mb-4">Settings</h2>

              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100 max-w-md">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Notification Preferences</h3>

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
                    <span className="text-slate-600">Production Updates</span>
                    <input type="checkbox" checked className="w-5 h-5 rounded border-slate-400 focus:ring-cyan-500 cursor-pointer" />
                  </label>

                  <label className="flex items-center justify-between">
                    <span className="text-slate-600">Dispatch Updates</span>
                    <input type="checkbox" checked className="w-5 h-5 rounded border-slate-400 focus:ring-cyan-500 cursor-pointer" />
                  </label>
                </div>

                <p className="text-xs text-slate-500 mt-3">Changes saved automatically.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;
