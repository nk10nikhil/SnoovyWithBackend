'use client';

import { useState, useEffect } from 'react';

export default function ProfilePage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => setUser(data));
  }, []);

  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">Profile Details</h2>
      <div className="bg-gray-50 p-6 rounded-sm">
        <p className="mb-4"><strong>Name:</strong> {user.name}</p>
        <p className="mb-4"><strong>Email:</strong> {user.email}</p>
        <p className="mb-4"><strong>Role:</strong> {user.role}</p>
      </div>
    </div>
  );
}
