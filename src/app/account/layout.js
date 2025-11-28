'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function AccountLayout({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error('Not authenticated');
      })
      .then((data) => setUser(data))
      .catch(() => router.push('/signin'));
  }, [router]);

  if (!user) return <div className="pt-24 text-center">Loading...</div>;

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif font-bold mb-8">My Account</h1>
      <div className="flex flex-col md:flex-row gap-12">
        <aside className="w-full md:w-1/4">
          <nav className="space-y-4">
            <Link href="/account" className="block text-gray-600 hover:text-black">Profile</Link>
            <Link href="/account/orders" className="block text-gray-600 hover:text-black">Orders</Link>
            <button 
              onClick={async () => {
                await fetch('/api/auth/logout', { method: 'POST' });
                router.push('/');
                router.refresh();
              }}
              className="text-gray-600 hover:text-red-500 text-left w-full"
            >
              Logout
            </button>
          </nav>
        </aside>
        <div className="w-full md:w-3/4">
          {children}
        </div>
      </div>
    </div>
  );
}
