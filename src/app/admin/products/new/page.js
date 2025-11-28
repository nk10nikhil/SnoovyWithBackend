'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    price: '',
    category: '',
    collection: '',
    description: '',
    imageUrl: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
 
    setUploading(true);
    const uploadData = new FormData();
    uploadData.append('file', file);
 
    try {
       const res = await fetch('/api/admin/upload', {
          method: 'POST',
          body: uploadData,
       });
       const data = await res.json();
       if (res.ok) {
          setFormData(prev => ({ ...prev, imageUrl: data.url }));
          toast.success('Image uploaded');
       } else {
          toast.error('Upload failed');
       }
    } catch (error) {
       console.error(error);
       toast.error('Upload error');
    } finally {
       setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          images: [{ url: formData.imageUrl }],
        }),
      });

      if (res.ok) {
        toast.success('Product created');
        router.push('/admin/products');
      } else {
        toast.error('Failed to create product');
      }
    } catch (error) {
      console.error(error);
      toast.error('Error creating product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h2 className="text-xl font-bold mb-6">Create Product</h2>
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
              <label className="block text-sm font-medium text-gray-700">Image</label>
              <input 
                type="file" 
                onChange={handleFileChange}
                className="mt-1 block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:border-0
                file:text-sm file:font-semibold
                file:bg-black file:text-white
                hover:file:bg-gray-800"
              />
              {uploading && <p className="text-xs text-gray-500 mt-1">Uploading...</p>}
              {formData.imageUrl && (
                 <div className="mt-2 w-20 h-20 bg-gray-100 overflow-hidden">
                    <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                 </div>
              )}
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
           <Button type="submit" disabled={loading || uploading}>
              {loading ? 'Creating...' : 'Create Product'}
           </Button>
        </div>
      </form>
    </div>
  );
}
