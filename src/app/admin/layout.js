'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLayout({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error('Not authenticated');
      })
      .then((data) => {
        if (data.role !== 'admin') {
           router.push('/');
        } else {
           setUser(data);
           setAuthorized(true);
        }
      })
      .catch(() => router.push('/signin'));
  }, [router]);

  if (!authorized) return <div className="pt-24 text-center">Loading Admin...</div>;

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif font-bold mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
         <aside className="bg-gray-50 p-6">
            <nav className="space-y-4">
               <a href="/admin" className="block hover:text-primary">Dashboard</a>
               <a href="/admin/products" className="block hover:text-primary">Products</a>
               <a href="/admin/orders" className="block hover:text-primary">Orders</a>
            </nav>
         </aside>
         <main className="md:col-span-3">
            {children}
         </main>
      </div>
    </div>
  );
}
