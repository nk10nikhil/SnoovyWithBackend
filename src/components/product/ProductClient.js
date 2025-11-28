'use client';

import { useState } from 'react';
import { useCartStore } from '@/lib/store';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';
import { Minus, Plus } from 'lucide-react';

export default function ProductClient({ product }) {
  const [qty, setQty] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState('');
  const { addToCart } = useCartStore();

  const handleAddToCart = () => {
     if (product.variants?.length > 0 && !selectedVariant) {
        toast.error('Please select a variant');
        return;
     }

     addToCart({
        _id: product._id,
        name: product.title,
        image: product.images?.[0]?.url,
        price: product.price,
        qty: qty,
        slug: product._id, // Using ID as slug for link back
        variant: selectedVariant
     });
     toast.success('Added to cart');
  };

  return (
    <div className="flex flex-col md:flex-row gap-12">
      {/* Gallery */}
      <div className="md:w-1/2">
         <div className="aspect-[3/4] bg-gray-100 overflow-hidden mb-4">
            {product.images?.[0]?.url && (
               <img src={product.images[0].url} alt={product.title} className="w-full h-full object-cover" />
            )}
         </div>
         {/* Thumbnails could go here */}
      </div>

      {/* Info */}
      <div className="md:w-1/2 sticky top-24 h-fit">
         <h1 className="text-3xl font-serif font-bold mb-2">{product.title}</h1>
         <p className="text-xl text-gray-900 mb-6">${product.price}</p>
         
         <div className="prose prose-sm mb-8 text-gray-600">
            <p>{product.description}</p>
         </div>

         {product.variants?.map((variant, idx) => (
            <div key={idx} className="mb-6">
               <h3 className="text-sm font-medium mb-2">{variant.name}</h3>
               <div className="flex flex-wrap gap-2">
                  {variant.options.map((option) => (
                     <button
                       key={option}
                       onClick={() => setSelectedVariant(option)}
                       className={`px-4 py-2 border text-sm transition-all ${selectedVariant === option ? 'border-black bg-black text-white' : 'border-gray-200 hover:border-black'}`}
                     >
                        {option}
                     </button>
                  ))}
               </div>
            </div>
         ))}

         <div className="flex items-center space-x-6 mb-8">
            <div className="flex items-center border border-gray-300">
               <button 
                 className="p-3 hover:bg-gray-100 transition-colors"
                 onClick={() => setQty(Math.max(1, qty - 1))}
               >
                 <Minus className="w-4 h-4" />
               </button>
               <span className="w-12 text-center">{qty}</span>
               <button 
                 className="p-3 hover:bg-gray-100 transition-colors"
                 onClick={() => setQty(qty + 1)}
               >
                 <Plus className="w-4 h-4" />
               </button>
            </div>
            <Button onClick={handleAddToCart} size="lg" className="flex-1">
               Add to Cart
            </Button>
         </div>

         <div className="border-t border-gray-200 pt-6 space-y-3 text-sm text-gray-500">
            <p>Free shipping on orders over $100</p>
            <p>30-day return policy</p>
         </div>
      </div>
    </div>
  );
}
