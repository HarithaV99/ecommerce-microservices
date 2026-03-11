import React, { useEffect, useState } from 'react';
import { orderAPI } from '../services/api';

const statusColor = { PENDING:'#f59e0b', COMPLETED:'#10b981', CANCELLED:'#ef4444', PROCESSING:'#3b82f6' };

export default function Orders({ user }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    orderAPI.getByUser(user.id || 1)
      .then(res => setOrders(res.data))
      .catch(() => setOrders([
        { id:1001, totalAmount:1999.99, status:'COMPLETED', createdAt:'2025-01-15', shippingAddress:'123 Main St', items:[] },
        { id:1002, totalAmount:349.99,  status:'PENDING',   createdAt:'2025-01-20', shippingAddress:'456 Elm Ave', items:[] },
      ]))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return <div className="page center"><p>Please login to view orders.</p></div>;
  if (loading) return <div className="loading"><div className="spinner"></div></div>;

  return (
    <div className="page">
      <h1>My Orders</h1>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div className="order-card" key={order.id}>
              <div className="order-header">
                <span className="order-id">Order #{order.id}</span>
                <span className="order-status" style={{ background: statusColor[order.status] + '22', color: statusColor[order.status] }}>
                  {order.status}
                </span>
              </div>
              <div className="order-details">
                <span>💰 ${order.totalAmount?.toFixed(2)}</span>
                <span>📅 {new Date(order.createdAt).toLocaleDateString()}</span>
                <span>📍 {order.shippingAddress}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
