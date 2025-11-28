'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/orders')
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error('Failed to fetch orders');
      })
      .then((data) => setOrders(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading orders...</div>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">Order History</h2>
      {orders.length === 0 ? (
        <div className="bg-gray-50 p-6 text-center">
           <p className="text-gray-500 mb-4">You haven't placed any orders yet.</p>
           <Link href="/shop" className="text-black font-medium underline">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order._id} className="bg-white border border-gray-100 p-6 shadow-sm">
               <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-4">
                  <div>
                     <span className="font-bold text-lg">#{order._id.substring(order._id.length - 6).toUpperCase()}</span>
                     <span className="text-gray-500 text-sm ml-4">{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div>
                     <span className={`px-3 py-1 text-xs font-bold uppercase ${order.isPaid ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {order.isPaid ? 'Paid' : 'Unpaid'}
                     </span>
                     <span className={`ml-2 px-3 py-1 text-xs font-bold uppercase bg-gray-100 text-gray-800`}>
                        {order.status}
                     </span>
                  </div>
               </div>
               
               <div className="space-y-2 mb-4">
                  {order.orderItems.map((item, idx) => (
                     <div key={idx} className="flex justify-between text-sm">
                        <span>{item.name} x {item.qty}</span>
                        <span>${item.price.toFixed(2)}</span>
                     </div>
                  ))}
               </div>

               <div className="flex justify-between items-center font-bold pt-4 border-t border-gray-100">
                  <span>Total</span>
                  <span>${order.totalPrice.toFixed(2)}</span>
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
