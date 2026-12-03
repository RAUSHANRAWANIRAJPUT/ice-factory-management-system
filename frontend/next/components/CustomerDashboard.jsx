'use client';

import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ClipboardList,
  CreditCard,
  FileText,
  LogOut,
  Package,
  Plus,
  RefreshCw,
  Snowflake,
  UserRound,
} from 'lucide-react';
import { apiRequest } from '../lib/api';

const sections = [
  ['Overview', ClipboardList],
  ['Place New Order', Plus],
  ['My Orders', Package],
  ['Order Tracking', RefreshCw],
  ['Order History', FileText],
  ['Invoices and Payments', CreditCard],
  ['My Profile', UserRound],
];

const statusClass = {
  Placed: 'bg-blue-50 text-blue-700',
  Confirmed: 'bg-indigo-50 text-indigo-700',
  Processing: 'bg-amber-50 text-amber-700',
  Ready: 'bg-cyan-50 text-cyan-700',
  Dispatched: 'bg-violet-50 text-violet-700',
  Delivered: 'bg-emerald-50 text-emerald-700',
  Cancelled: 'bg-red-50 text-red-700',
  unpaid: 'bg-amber-50 text-amber-700',
  partially_paid: 'bg-blue-50 text-blue-700',
  paid: 'bg-emerald-50 text-emerald-700',
};

async function fetchCustomerWorkspace() {
  const [overviewResult, ordersResult, invoicesResult, profileResult] = await Promise.all([
    apiRequest('/customer/overview'),
    apiRequest('/customer/orders'),
    apiRequest('/customer/invoices'),
    apiRequest('/customer/profile'),
  ]);
  return {
    overview: overviewResult.overview,
    orders: ordersResult.orders,
    invoices: invoicesResult.invoices,
    profile: profileResult.user,
  };
}

function formatMoney(paise = 0) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(paise / 100);
}

function formatDate(value) {
  if (!value) return 'Not scheduled';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? 'Not scheduled'
    : new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' }).format(date);
}

function StatusBadge({ status }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusClass[status] || 'bg-slate-100 text-slate-600'}`}>
      {String(status || 'Unknown').replace('_', ' ')}
    </span>
  );
}

function EmptyState({ children }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-sm text-slate-500">
      {children}
    </div>
  );
}

export default function CustomerDashboard({ user, onLogout, onUserUpdated }) {
  const [section, setSection] = useState('Overview');
  const [overview, setOverview] = useState(null);
  const [orders, setOrders] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [profile, setProfile] = useState(user);
  const [profileForm, setProfileForm] = useState({
    name: user.name || '',
    email: user.email || '',
    phone: user.phone || '',
    company: user.company || '',
    address: user.address || '',
  });
  const [orderForm, setOrderForm] = useState({
    product: '',
    quantity: '',
    deliveryAddress: user.address || '',
    requestedDeliveryAt: '',
  });
  const [selectedOrderId, setSelectedOrderId] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    fetchCustomerWorkspace()
      .then((workspace) => {
        if (!active) return;
        setOverview(workspace.overview);
        setOrders(workspace.orders);
        setInvoices(workspace.invoices);
        setProfile(workspace.profile);
        setProfileForm(workspace.profile);
        setOrderForm((current) => ({
          ...current,
          deliveryAddress: workspace.profile.address || '',
        }));
      })
      .catch((error) => {
        if (active) setErrorMessage(error.message || 'Unable to load your customer information.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const activeOrders = orders.filter(
    (order) => order.status !== 'Delivered' && order.status !== 'Cancelled'
  );
  const orderHistory = orders.filter(
    (order) => order.status === 'Delivered' || order.status === 'Cancelled'
  );
  const selectedOrder =
    orders.find((order) => order._id === selectedOrderId) || orders[0] || null;

  function updateOrderField(event) {
    setOrderForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function updateProfileField(event) {
    setProfileForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submitOrder(event) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage('');
    setNotice('');

    try {
      await apiRequest('/customer/orders', {
        method: 'POST',
        body: JSON.stringify({
          ...orderForm,
          quantity: Number(orderForm.quantity),
          requestedDeliveryAt: orderForm.requestedDeliveryAt
            ? new Date(orderForm.requestedDeliveryAt).toISOString()
            : undefined,
        }),
      });
      setSection('My Orders');
      setNotice('Your order has been submitted.');
      setOrderForm((current) => ({ ...current, product: '', quantity: '', requestedDeliveryAt: '' }));
      try {
        const workspace = await fetchCustomerWorkspace();
        setOverview(workspace.overview);
        setOrders(workspace.orders);
        setInvoices(workspace.invoices);
        setProfile(workspace.profile);
        setProfileForm(workspace.profile);
      } catch (refreshError) {
        setErrorMessage(`Order submitted, but account data could not be refreshed: ${refreshError.message}`);
      }
    } catch (error) {
      setErrorMessage(error.message || 'Unable to submit your order.');
    } finally {
      setSubmitting(false);
    }
  }

  async function submitProfile(event) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage('');
    setNotice('');

    try {
      const result = await apiRequest('/customer/profile', {
        method: 'PATCH',
        body: JSON.stringify({
          name: profileForm.name,
          phone: profileForm.phone,
          company: profileForm.company,
          address: profileForm.address,
        }),
      });
      setProfile(result.user);
      setProfileForm((current) => ({ ...current, ...result.user }));
      setOrderForm((current) => ({ ...current, deliveryAddress: result.user.address || '' }));
      onUserUpdated(result.user);
      setNotice('Your profile has been updated.');
    } catch (error) {
      setErrorMessage(error.message || 'Unable to update your profile.');
    } finally {
      setSubmitting(false);
    }
  }

  function renderOrders(rows, emptyMessage) {
    if (rows.length === 0) return <EmptyState>{emptyMessage}</EmptyState>;

    return (
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-5 py-4 font-semibold">Order</th>
              <th className="px-5 py-4 font-semibold">Product</th>
              <th className="px-5 py-4 font-semibold">Quantity</th>
              <th className="px-5 py-4 font-semibold">Delivery</th>
              <th className="px-5 py-4 font-semibold">Status</th>
              <th className="px-5 py-4 font-semibold">Tracking</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((order) => (
              <tr key={order._id} className="border-b border-slate-50 last:border-0">
                <td className="px-5 py-4 font-semibold text-slate-800">{order.orderNumber}</td>
                <td className="px-5 py-4 text-slate-600">{order.product}</td>
                <td className="px-5 py-4 text-slate-600">{order.quantity}</td>
                <td className="px-5 py-4 text-slate-600">{formatDate(order.requestedDeliveryAt)}</td>
                <td className="px-5 py-4"><StatusBadge status={order.status} /></td>
                <td className="px-5 py-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedOrderId(order._id);
                      setSection('Order Tracking');
                    }}
                    className="font-semibold text-sky-800 hover:underline"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  function renderSection() {
    if (loading) {
      return <EmptyState>Loading your account data…</EmptyState>;
    }
    if (overview === null) {
      return <EmptyState>Customer data is unavailable until the backend connection is restored.</EmptyState>;
    }

    if (section === 'Overview') {
      return (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ['Active orders', overview?.activeOrders ?? 0, Package],
              ['Orders delivered', overview?.completedOrders ?? 0, ClipboardList],
              ['Open invoices', overview?.unpaidInvoices ?? 0, FileText],
              ['Balance due', formatMoney(overview?.balanceDuePaise ?? 0), CreditCard],
            ].map(([label, value, Icon]) => (
              <section key={label} className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">{label}</p>
                  <Icon className="text-sky-700" size={19} />
                </div>
                <p className="mt-4 text-2xl font-semibold text-slate-900">{value}</p>
              </section>
            ))}
          </div>
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Recent orders</h2>
              <button type="button" onClick={() => setSection('My Orders')} className="text-sm font-semibold text-sky-800 hover:underline">
                View all
              </button>
            </div>
            {renderOrders(orders.slice(0, 4), 'Your order activity will appear here after you place an order.')}
          </section>
        </div>
      );
    }

    if (section === 'Place New Order') {
      return (
        <form onSubmit={submitOrder} className="max-w-3xl space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Order details</h2>
            <p className="mt-1 text-sm text-slate-500">Submit your request for the factory to review and confirm.</p>
          </div>
          <label className="grid gap-1.5 text-sm font-medium text-slate-700">
            Product or ice type
            <input name="product" required maxLength={100} value={orderForm.product} onChange={updateOrderField} className="rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100" placeholder="Describe the ice product you need" />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium text-slate-700">
              Quantity
              <input name="quantity" type="number" min="1" max="1000000" step="1" required value={orderForm.quantity} onChange={updateOrderField} className="rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100" />
            </label>
            <label className="grid gap-1.5 text-sm font-medium text-slate-700">
              Requested delivery
              <input name="requestedDeliveryAt" type="datetime-local" value={orderForm.requestedDeliveryAt} onChange={updateOrderField} className="rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100" />
            </label>
          </div>
          <label className="grid gap-1.5 text-sm font-medium text-slate-700">
            Delivery address
            <textarea name="deliveryAddress" rows="3" maxLength={500} required value={orderForm.deliveryAddress} onChange={updateOrderField} className="rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100" />
          </label>
          <p className="text-xs text-slate-500">Pricing and availability will be confirmed by the factory before an invoice is issued.</p>
          <button type="submit" disabled={submitting} className="inline-flex items-center gap-2 rounded-lg bg-[#002B57] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#073b70] disabled:opacity-60">
            {submitting ? 'Submitting…' : 'Submit order'} <ArrowRight size={16} />
          </button>
        </form>
      );
    }

    if (section === 'My Orders') {
      return (
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">My orders</h2>
            <p className="mt-1 text-sm text-slate-500">Orders associated with your account.</p>
          </div>
          {renderOrders(orders, 'You have not placed any orders yet.')}
        </section>
      );
    }

    if (section === 'Order Tracking') {
      return (
        <section className="max-w-3xl space-y-5">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Order tracking</h2>
            <p className="mt-1 text-sm text-slate-500">Follow status updates recorded by the factory.</p>
          </div>
          {orders.length === 0 ? (
            <EmptyState>Tracking will be available after you place an order.</EmptyState>
          ) : (
            <>
              <label className="grid max-w-md gap-1.5 text-sm font-medium text-slate-700">
                Select order
                <select value={selectedOrder?._id || ''} onChange={(event) => setSelectedOrderId(event.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5">
                  {orders.map((order) => <option key={order._id} value={order._id}>{order.orderNumber} · {order.product}</option>)}
                </select>
              </label>
              {selectedOrder && (
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                      <p className="font-semibold text-slate-900">{selectedOrder.orderNumber}</p>
                      <p className="mt-1 text-sm text-slate-500">{selectedOrder.product} · {selectedOrder.quantity}</p>
                    </div>
                    <StatusBadge status={selectedOrder.status} />
                  </div>
                  <ol className="mt-5 space-y-5">
                    {(selectedOrder.trackingEvents || []).map((event) => (
                      <li key={event._id} className="flex gap-3">
                        <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-sky-600" />
                        <div>
                          <p className="text-sm font-semibold text-slate-800">{event.status}</p>
                          {event.note && <p className="mt-1 text-sm text-slate-500">{event.note}</p>}
                          <p className="mt-1 text-xs text-slate-400">{formatDate(event.createdAt)}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </>
          )}
        </section>
      );
    }

    if (section === 'Order History') {
      return (
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Order history</h2>
            <p className="mt-1 text-sm text-slate-500">Delivered and cancelled orders.</p>
          </div>
          {renderOrders(orderHistory, 'Completed order history will appear here when available.')}
        </section>
      );
    }

    if (section === 'Invoices and Payments') {
      return (
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Invoices and payments</h2>
            <p className="mt-1 text-sm text-slate-500">Invoices and payment records linked to your orders.</p>
          </div>
          {invoices.length === 0 ? (
            <EmptyState>No invoices have been issued to your account.</EmptyState>
          ) : (
            <div className="space-y-4">
              {invoices.map((invoice) => (
                <article key={invoice.id} className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">{invoice.invoiceNumber}</p>
                      <p className="mt-1 text-sm text-slate-500">Order {invoice.orderId}</p>
                    </div>
                    <StatusBadge status={invoice.status} />
                  </div>
                  <dl className="mt-5 grid gap-4 sm:grid-cols-3">
                    <div><dt className="text-xs text-slate-500">Invoice amount</dt><dd className="mt-1 font-semibold">{formatMoney(invoice.amountDuePaise)}</dd></div>
                    <div><dt className="text-xs text-slate-500">Paid</dt><dd className="mt-1 font-semibold">{formatMoney(invoice.paidPaise)}</dd></div>
                    <div><dt className="text-xs text-slate-500">Balance due</dt><dd className="mt-1 font-semibold">{formatMoney(invoice.balanceDuePaise)}</dd></div>
                  </dl>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-sm">
                    <span className="text-slate-500">Due {formatDate(invoice.dueAt)}</span>
                  </div>
                  {invoice.payments.length > 0 && (
                    <div className="mt-4 border-t border-slate-100 pt-4">
                      <h3 className="text-sm font-semibold text-slate-800">Payment records</h3>
                      <ul className="mt-2 space-y-2">
                        {invoice.payments.map((payment, index) => (
                          <li key={`${payment.paidAt}-${index}`} className="flex flex-wrap justify-between gap-2 text-sm text-slate-600">
                            <span>{payment.method.replace('_', ' ')} · {formatDate(payment.paidAt)}</span>
                            <span className="font-medium">{formatMoney(payment.amountPaise)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
          <p className="text-xs text-slate-500">Payments are recorded by factory staff. Online checkout is not configured.</p>
        </section>
      );
    }

    return (
      <form onSubmit={submitProfile} className="max-w-3xl space-y-5 rounded-xl border border-slate-200 bg-white p-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">My profile</h2>
          <p className="mt-1 text-sm text-slate-500">Manage the contact and delivery details saved to your account.</p>
        </div>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Full name
          <input name="name" required maxLength={100} value={profileForm.name} onChange={updateProfileField} className="rounded-lg border border-slate-200 px-3 py-2.5" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Email
          <input value={profileForm.email} readOnly className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-500" />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-medium text-slate-700">
            Phone
            <input name="phone" type="tel" maxLength={32} value={profileForm.phone} onChange={updateProfileField} className="rounded-lg border border-slate-200 px-3 py-2.5" />
          </label>
          <label className="grid gap-1.5 text-sm font-medium text-slate-700">
            Company
            <input name="company" maxLength={120} value={profileForm.company} onChange={updateProfileField} className="rounded-lg border border-slate-200 px-3 py-2.5" />
          </label>
        </div>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Default delivery address
          <textarea name="address" rows="3" maxLength={500} value={profileForm.address} onChange={updateProfileField} className="rounded-lg border border-slate-200 px-3 py-2.5" />
        </label>
        <button type="submit" disabled={submitting} className="rounded-lg bg-[#002B57] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#073b70] disabled:opacity-60">
          {submitting ? 'Saving…' : 'Save profile'}
        </button>
      </form>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] lg:flex">
      <aside className="bg-[#002B57] text-white lg:fixed lg:inset-y-0 lg:w-64">
        <div className="flex items-center gap-3 px-6 py-6">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10"><Snowflake size={23} /></span>
          <div><p className="font-bold">Frostline</p><p className="text-xs text-sky-200">CUSTOMER PORTAL</p></div>
        </div>
        <nav className="flex gap-2 overflow-x-auto px-3 pb-4 lg:block lg:space-y-1">
          {sections.map(([label, Icon]) => (
            <button
              key={label}
              type="button"
              onClick={() => { setSection(label); setErrorMessage(''); setNotice(''); }}
              className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition lg:w-full ${section === label ? 'bg-white/15 font-semibold text-white' : 'text-sky-100/75 hover:bg-white/10 hover:text-white'}`}
            >
              <Icon size={17} /> {label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 lg:ml-64">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">Customer workspace</p>
            <h1 className="mt-1 text-xl font-semibold text-slate-900">{section}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">{profile.name || user.name}</p>
              <p className="text-xs text-slate-500">{profile.email || user.email}</p>
            </div>
            <button type="button" onClick={onLogout} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              <LogOut size={16} /> Sign out
            </button>
          </div>
        </header>

        <div className="space-y-5 p-5 sm:p-8">
          {errorMessage && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMessage}
            </p>
          )}
          {notice && (
            <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {notice}
            </p>
          )}
          {renderSection()}
        </div>
      </main>
    </div>
  );
}
