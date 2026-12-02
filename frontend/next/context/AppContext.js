'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Auth State
  const [user, setUser] = useState(null); // { email, role: 'admin' | 'staff', name }

  // Initial Demo Data
  const [productionRecords, setProductionRecords] = useState([
    { id: 'PRD-1001', date: '2026-11-30', blockSize: '50kg Block', quantity: 120, tankNo: 'Tank 1', staff: 'Ramesh Kumar', status: 'Completed', yieldTons: 6.0 },
    { id: 'PRD-1002', date: '2026-11-30', blockSize: '25kg Block', quantity: 200, tankNo: 'Tank 2', staff: 'Suresh Patel', status: 'In Progress', yieldTons: 5.0 },
    { id: 'PRD-1003', date: '2026-11-29', blockSize: '10kg Block', quantity: 350, tankNo: 'Tank 3', staff: 'Amit Singh', status: 'Completed', yieldTons: 3.5 },
    { id: 'PRD-1004', date: '2026-11-29', blockSize: 'Ice Cubes (5kg)', quantity: 400, tankNo: 'Tank 4', staff: 'Ramesh Kumar', status: 'Completed', yieldTons: 2.0 }
  ]);

  const [freezingCycles, setFreezingCycles] = useState([
    { id: 'FC-501', blockSize: '50kg Block', quantity: 150, tankNo: 'Tank 1', startTime: '2026-11-30 06:00', expectedCompletion: '2026-11-30 14:00', actualCompletion: '-', status: 'In Progress', operator: 'Ramesh Kumar' },
    { id: 'FC-502', blockSize: '25kg Block', quantity: 200, tankNo: 'Tank 2', startTime: '2026-11-30 08:30', expectedCompletion: '2026-11-30 15:30', actualCompletion: '-', status: 'In Progress', operator: 'Suresh Patel' },
    { id: 'FC-503', blockSize: '10kg Block', quantity: 300, tankNo: 'Tank 3', startTime: '2026-11-30 02:00', expectedCompletion: '2026-11-30 08:00', actualCompletion: '2026-11-30 08:15', status: 'Completed', operator: 'Amit Singh' },
    { id: 'FC-504', blockSize: '50kg Block', quantity: 120, tankNo: 'Tank 4', startTime: '2026-11-29 20:00', expectedCompletion: '2026-11-30 04:00', actualCompletion: '2026-11-30 04:10', status: 'Completed', operator: 'Ramesh Kumar' }
  ]);

  const [inventory, setInventory] = useState([
    { id: 'INV-1', blockSize: '50kg Block', availableStock: 450, minThreshold: 100, warehouse: 'Main Cold Storage A', unitPrice: 180 },
    { id: 'INV-2', blockSize: '25kg Block', availableStock: 680, minThreshold: 150, warehouse: 'Main Cold Storage A', unitPrice: 95 },
    { id: 'INV-3', blockSize: '10kg Block', availableStock: 890, minThreshold: 200, warehouse: 'Storage B', unitPrice: 45 },
    { id: 'INV-4', blockSize: 'Ice Cubes (5kg)', availableStock: 1250, minThreshold: 300, warehouse: 'Storage B', unitPrice: 25 },
    { id: 'INV-5', blockSize: 'Flake Ice (per 50kg)', availableStock: 140, minThreshold: 50, warehouse: 'Storage C', unitPrice: 160 }
  ]);

  const [customers, setCustomers] = useState([
    { id: 'CUST-001', name: 'Coastal Fisheries Corp', phone: '+91 98765 43210', address: 'Harbor Wharf, Zone 4', type: 'Fisheries', outstanding: 12500, creditLimit: 50000 },
    { id: 'CUST-002', name: 'Metro Cold Storage & Ice', phone: '+91 98234 56789', address: 'Industrial Area, Phase 2', type: 'Cold Storage', outstanding: 0, creditLimit: 100000 },
    { id: 'CUST-003', name: 'Royal Seafood Exports', phone: '+91 97111 22334', address: 'Docks Road, Port Gate 3', type: 'Seafood Exporter', outstanding: 34000, creditLimit: 75000 },
    { id: 'CUST-004', name: 'Fresh Vegetable Market Union', phone: '+91 96555 44332', address: 'Main Grain Mandi', type: 'Vegetable Vendor', outstanding: 4500, creditLimit: 20000 }
  ]);

  const [orders, setOrders] = useState([
    { id: 'ORD-801', customerName: 'Coastal Fisheries Corp', blockSize: '50kg Block', quantity: 80, unitPrice: 180, totalAmount: 14400, orderDate: '2026-11-30', deliveryDate: '2026-11-30', status: 'Dispatched', paymentStatus: 'Paid' },
    { id: 'ORD-802', customerName: 'Metro Cold Storage & Ice', blockSize: '25kg Block', quantity: 150, unitPrice: 95, totalAmount: 14250, orderDate: '2026-11-30', deliveryDate: '2026-12-01', status: 'Processing', paymentStatus: 'Partial' },
    { id: 'ORD-803', customerName: 'Royal Seafood Exports', blockSize: '50kg Block', quantity: 100, unitPrice: 180, totalAmount: 18000, orderDate: '2026-11-29', deliveryDate: '2026-11-30', status: 'Delivered', paymentStatus: 'Paid' },
    { id: 'ORD-804', customerName: 'Fresh Vegetable Market Union', blockSize: '10kg Block', quantity: 200, unitPrice: 45, totalAmount: 9000, orderDate: '2026-11-30', deliveryDate: '2026-11-30', status: 'Pending', paymentStatus: 'Unpaid' }
  ]);

  const [dispatches, setDispatches] = useState([
    { id: 'DSP-901', orderId: 'ORD-801', customerName: 'Coastal Fisheries Corp', quantity: 80, blockSize: '50kg Block', vehicleNo: 'KA-01-HH-4521', driverName: 'Mohan Das', dispatchTime: '2026-11-30 09:30', status: 'Dispatched' },
    { id: 'DSP-902', orderId: 'ORD-803', customerName: 'Royal Seafood Exports', quantity: 100, blockSize: '50kg Block', vehicleNo: 'KA-05-MK-8899', driverName: 'Rajesh G.', dispatchTime: '2026-11-30 07:00', status: 'Delivered' }
  ]);

  const [staff, setStaff] = useState([
    { id: 'STF-01', name: 'Ramesh Kumar', role: 'Plant Operator', phone: '+91 99001 12233', shift: 'Morning (6AM - 2PM)', status: 'Active', accessModules: ['Production', 'Freezing', 'Inventory'] },
    { id: 'STF-02', name: 'Suresh Patel', role: 'Shift Supervisor', phone: '+91 99223 34455', shift: 'Morning (6AM - 2PM)', status: 'Active', accessModules: ['Production', 'Freezing', 'Inventory', 'Orders', 'Dispatch'] },
    { id: 'STF-03', name: 'Amit Singh', role: 'Freezing Technician', phone: '+91 98445 56677', shift: 'Night (10PM - 6AM)', status: 'Active', accessModules: ['Production', 'Freezing'] },
    { id: 'STF-04', name: 'Mohan Das', role: 'Dispatch Driver', phone: '+91 97667 88990', shift: 'General', status: 'Active', accessModules: ['Dispatch'] }
  ]);

  const [expenses, setExpenses] = useState([
    { id: 'EXP-101', category: 'Electricity & Power', amount: 85000, description: 'Monthly industrial HT power bill for compressors', date: '2026-11-28', paymentMethod: 'Bank Transfer' },
    { id: 'EXP-102', category: 'Water Supply', amount: 12000, description: 'Borewell & municipal tanker water supply', date: '2026-11-29', paymentMethod: 'UPI' },
    { id: 'EXP-103', category: 'Ammonia Gas Refill', amount: 24000, description: 'Refrigeration cycle coolant top-up', date: '2026-11-25', paymentMethod: 'Cheque' },
    { id: 'EXP-104', category: 'Plant Maintenance', amount: 15000, description: 'Overhauling of Ice Can Hoist Crane motor', date: '2026-11-27', paymentMethod: 'Cash' }
  ]);

  const [notifications, setNotifications] = useState([
    { id: 1, text: 'New order ORD-804 received from Fresh Vegetable Market Union', time: '10 mins ago', read: false },
    { id: 2, text: 'Freezing cycle FC-503 completed successfully', time: '4 hours ago', read: false },
    { id: 3, text: 'Daily electricity consumption recorded: 85,000 INR', time: '1 day ago', read: true }
  ]);

  // Toast Notification state
  const [toast, setToast] = useState(null); // { message, type: 'success' | 'error' }

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const login = (email, password) => {
    if (email === 'admin@icefactory.com') {
      setUser({ email, role: 'admin', name: 'Factory Administrator' });
      showToast('Welcome back, Admin!');
      return true;
    } else if (email === 'staff@icefactory.com') {
      setUser({ email, role: 'staff', name: 'Ramesh Kumar (Operator)' });
      showToast('Welcome back, Staff Operator!');
      return true;
    } else {
      showToast('Invalid credentials. Use demo accounts.', 'error');
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    showToast('Logged out successfully.');
  };

  return (
    <AppContext.Provider value={{
      user, setUser, login, logout,
      productionRecords, setProductionRecords,
      freezingCycles, setFreezingCycles,
      inventory, setInventory,
      customers, setCustomers,
      orders, setOrders,
      dispatches, setDispatches,
      staff, setStaff,
      expenses, setExpenses,
      notifications, setNotifications,
      toast, showToast
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
