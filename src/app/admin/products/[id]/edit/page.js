'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';

export default function EditProductPage({ params }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    price: '',
    category: '',
    collection: '',
    description: '',
    imageUrl: '', 
  });

  useEffect(() => {
    fetch(`/api/products/${params.id}`)
      .then(res => {
         if (res.ok) return res.json();
         throw new Error('Failed to fetch product');
      })
      .then(data => {
         setFormData({
            title: data.title,
            slug: data.slug,
            price: data.price,
            category: data.category,
            collection: data.collection || '',
            description: data.description,
            imageUrl: data.images?.[0]?.url || '',
         });
      })
      .catch(() => toast.error('Product not found'))
      .finally(() => setFetching(false));
  }, [params.id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/products/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          images: [{ url: formData.imageUrl }],
        }),
      });

      if (res.ok) {
        toast.success('Product updated');
        router.push('/admin/products');
      } else {
        toast.error('Failed to update product');
      }
    } catch (error) {
      console.error(error);
      toast.error('Error updating product');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div>Loading product...</div>;

  return (
    <div className="max-w-2xl">
      <h2 className="text-xl font-bold mb-6">Edit Product</h2>
      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 shadow-sm border border-gray-100">
        <div>
          <label className="block text-sm font-medium text-gray-700">Title</label>
          <input 
            type="text" 
            name="title" 
            required
            value={formData.title} 
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 px-3 py-2 focus:ring-black focus:border-black"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Slug</label>
          <input 
            type="text" 
            name="slug" 
            required
            value={formData.slug} 
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 px-3 py-2 focus:ring-black focus:border-black"
          />
        </div>
        <div className="grid grid-cols-2 gap-6">
           <div>
              <label className="block text-sm font-medium text-gray-700">Price</label>
              <input 
                type="number" 
                name="price" 
                required
                value={formData.price} 
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 px-3 py-2 focus:ring-black focus:border-black"
              />
           </div>
           <div>
              <label className="block text-sm font-medium text-gray-700">Image URL</label>
              <input 
                type="text" 
                name="imageUrl" 
                value={formData.imageUrl} 
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 px-3 py-2 focus:ring-black focus:border-black"
              />
           </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
           <div>
              <label className="block text-sm font-medium text-gray-700">Category</label>
              <input 
                type="text" 
                name="category" 
                required
                value={formData.category} 
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 px-3 py-2 focus:ring-black focus:border-black"
              />
           </div>
           <div>
              <label className="block text-sm font-medium text-gray-700">Collection</label>
              <input 
                type="text" 
                name="collection" 
                value={formData.collection} 
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 px-3 py-2 focus:ring-black focus:border-black"
              />
           </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea 
            name="description" 
            required
            rows={4}
            value={formData.description} 
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 px-3 py-2 focus:ring-black focus:border-black"
          />
        </div>
        
        <div className="flex justify-end">
           <Button type="submit" disabled={loading}>
              {loading ? 'Updating...' : 'Update Product'}
           </Button>
        </div>
      </form>
    </div>
  );
}
