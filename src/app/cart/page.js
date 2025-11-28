'use client';

import { useCartStore } from '@/lib/store';
import { useEffect, useState } from 'react';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { Trash2, Plus, Minus } from 'lucide-react';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQty, cartTotal } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    useCartStore.persist.rehydrate();
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-screen pt-24 text-center">Loading...</div>;

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl font-serif font-bold mb-12">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-24 bg-gray-50">
          <p className="text-xl text-gray-500 mb-8">Your cart is currently empty.</p>
          <Link href="/shop">
            <Button size="lg">Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="lg:w-2/3">
            <div className="border-b border-gray-200 pb-4 mb-4 hidden md:flex justify-between text-sm text-gray-500 uppercase tracking-wider font-medium">
              <span className="w-1/2">Product</span>
              <span className="w-1/6 text-center">Quantity</span>
              <span className="w-1/6 text-right">Total</span>
              <span className="w-1/12"></span>
            </div>

            <div className="space-y-8">
              {cartItems.map((item) => (
                <div key={`${item._id}-${item.variant}`} className="flex flex-col md:flex-row items-center border-b border-gray-100 pb-8 last:border-0">
                  {/* Product Info */}
                  <div className="w-full md:w-1/2 flex items-center space-x-6 mb-4 md:mb-0">
                    <div className="w-24 h-32 bg-gray-100 flex-shrink-0 overflow-hidden relative">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-gray-200" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-1">
                        <Link href={`/product/${item.slug}`}>{item.name}</Link>
                      </h3>
                      <p className="text-sm text-gray-500 mb-2">{item.variant}</p>
                      <p className="text-sm font-medium">${item.price.toFixed(2)}</p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="w-full md:w-1/6 flex justify-center mb-4 md:mb-0">
                    <div className="flex items-center border border-gray-300">
                      <button 
                        className="p-2 hover:bg-gray-100 transition-colors"
                        onClick={() => updateQty(item._id, item.variant, Math.max(1, item.qty - 1))}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center text-sm">{item.qty}</span>
                      <button 
                        className="p-2 hover:bg-gray-100 transition-colors"
                        onClick={() => updateQty(item._id, item.variant, item.qty + 1)}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="w-full md:w-1/6 text-center md:text-right font-medium mb-4 md:mb-0">
                    ${(item.price * item.qty).toFixed(2)}
                  </div>

                  {/* Remove */}
                  <div className="w-full md:w-1/12 text-center md:text-right">
                    <button 
                      onClick={() => removeFromCart(item._id, item.variant)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="lg:w-1/3">
            <div className="bg-gray-50 p-8 sticky top-24">
              <h2 className="text-xl font-serif font-bold mb-6">Order Summary</h2>
              
              <div className="flex justify-between mb-4 text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">${cartTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-4 text-sm">
                <span className="text-gray-600">Shipping</span>
                <span className="text-gray-500">Calculated at checkout</span>
              </div>
              <div className="flex justify-between mb-4 text-sm">
                <span className="text-gray-600">Tax</span>
                <span className="text-gray-500">Calculated at checkout</span>
              </div>
              
              <div className="border-t border-gray-200 pt-4 mt-4 flex justify-between items-center mb-8">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-lg">${cartTotal().toFixed(2)}</span>
              </div>
              
              <Link href="/checkout">
                <Button className="w-full" size="lg">Proceed to Checkout</Button>
              </Link>

              <div className="mt-6 text-center">
                 <p className="text-xs text-gray-500">Secure Checkout - SSL Encrypted</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
