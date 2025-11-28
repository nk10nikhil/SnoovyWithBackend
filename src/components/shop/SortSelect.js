'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export default function SortSelect() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSort = searchParams.get('sort') || '-createdAt';

  const handleChange = (e) => {
    const params = new URLSearchParams(searchParams);
    params.set('sort', e.target.value);
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="flex items-center space-x-4">
       <span className="text-sm text-gray-500">Sort by:</span>
       <select 
         className="text-sm border-none bg-transparent font-medium focus:ring-0 cursor-pointer"
         onChange={handleChange}
         value={currentSort}
       >
          <option value="-createdAt">Newest</option>
          <option value="price">Price: Low to High</option>
          <option value="-price">Price: High to Low</option>
       </select>
    </div>
  );
}
