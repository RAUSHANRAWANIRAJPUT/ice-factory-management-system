'use client';

import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard, Factory, Timer, Package, ShoppingCart, Users,
  ClipboardList, Truck, UserCog, Receipt, BarChart3, Settings, LogOut, Bell, Search, Snowflake
} from 'lucide-react';

export default function Sidebar({ currentTab, setCurrentTab }) {
  const { user, logout, notifications } = useApp();

  const adminNav = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'production', label: 'Production Management', icon: Factory },
    { id: 'freezing', label: 'Freezing Cycle', icon: Timer },
    { id: 'inventory', label: 'Ice Stock / Inventory', icon: Package },
    { id: 'sales', label: 'Sales Management', icon: ShoppingCart },
    { id: 'customers', label: 'Customer Management', icon: Users },
    { id: 'orders', label: 'Orders Management', icon: ClipboardList },
    { id: 'dispatch', label: 'Dispatch Management', icon: Truck },
    { id: 'staff', label: 'Staff Management', icon: UserCog },
    { id: 'expenses', label: 'Expenses Management', icon: Receipt },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const staffNav = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'production', label: 'Add Production', icon: Factory },
    { id: 'freezing', label: 'Freezing Cycle', icon: Timer },
    { id: 'inventory', label: 'Update Ice Stock', icon: Package },
    { id: 'orders', label: 'Orders', icon: ClipboardList },
    { id: 'dispatch', label: 'Dispatch', icon: Truck },
    { id: 'activities', label: 'My Activities', icon: ClipboardList },
    { id: 'profile', label: 'Profile', icon: UserCog },
  ];

  const navItems = user?.role === 'admin' ? adminNav : staffNav;

  return (
    <aside className="w-64 bg-navy-900 text-slate-300 flex flex-col h-screen sticky top-0 border-r border-navy-800 shadow-xl z-30">
      {/* Brand Header */}
      <div className="p-5 border-b border-navy-800/80 flex items-center space-x-3 bg-navy-900">
        <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center border border-cyan-400/30 text-cyan-400 shadow-inner">
          <Snowflake className="w-6 h-6 animate-spin-slow" />
        </div>
        <div>
          <h2 className="font-bold text-white text-base tracking-wide">Himalayan Ice</h2>
          <p className="text-xs text-cyan-400 font-medium capitalize">{user?.role} Portal</p>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`w-full flex items-center space-x-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/20'
                  : 'hover:bg-navy-800/60 text-slate-400 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-navy-800 bg-navy-950/40">
        <div className="flex items-center justify-between mb-3 px-2">
          <div className="truncate">
            <p className="text-xs font-bold text-white truncate">{user?.name}</p>
            <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
          </div>
          <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-300 text-[10px] font-semibold rounded-full border border-cyan-500/20 uppercase">
            {user?.role}
          </span>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center justify-center space-x-2 py-2.5 px-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl text-xs font-semibold border border-red-500/20 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
