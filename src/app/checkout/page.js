'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/lib/store';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';
import Script from 'next/script';

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCartStore();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });

  const subtotal = cartTotal();
  const tax = subtotal * 0.18; // 18% GST for example
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + tax + shipping;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = async () => {
    if (!formData.address || !formData.city || !formData.postalCode || !formData.country) {
      toast.error('Please fill in all shipping details');
      return;
    }

    setLoading(true);

    try {
      // 1. Create Order on Server (Razorpay)
      const res = await fetch('/api/checkout/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: total,
          currency: 'USD', // Changed to USD for now as per prompt implied standard, but Razorpay usually INR. Let's assume INR or converting.
          // Actually, Razorpay works best with INR. Let's stick to simple numbers.
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      // 2. Open Razorpay Modal
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
        amount: data.amount,
        currency: data.currency,
        name: 'OWR Store',
        description: 'Purchase',
        order_id: data.id,
        handler: async function (response) {
          // 3. Verify Payment
          const verifyRes = await fetch('/api/checkout/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              orderData: {
                orderItems: cartItems,
                shippingAddress: formData,
                itemsPrice: subtotal,
                taxPrice: tax,
                shippingPrice: shipping,
                totalPrice: total,
              }
            }),
          });

          const verifyData = await verifyRes.json();
          
          if (verifyRes.ok) {
            toast.success('Payment Successful!');
            clearCart();
            router.push(`/account/orders`); // Redirect to orders page
          } else {
             toast.error('Payment Verification Failed');
          }
        },
        prefill: {
          name: 'User Name', // Should come from auth
          email: 'user@example.com',
          contact: '9999999999',
        },
        theme: {
          color: '#111111',
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (error) {
      console.error(error);
      toast.error('Payment failed to initialize');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
     return <div className="text-center pt-24">Cart is empty</div>;
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <h1 className="text-3xl font-serif font-bold mb-12">Checkout</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Shipping Form */}
        <div className="lg:w-2/3">
           <h2 className="text-xl font-bold mb-6">Shipping Address</h2>
           <div className="grid grid-cols-1 gap-6">
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                 <input 
                   type="text" 
                   name="address"
                   value={formData.address}
                   onChange={handleInputChange}
                   className="w-full border-gray-300 px-4 py-3 border focus:ring-black focus:border-black"
                 />
              </div>
              <div className="grid grid-cols-2 gap-6">
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                    <input 
                      type="text" 
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full border-gray-300 px-4 py-3 border focus:ring-black focus:border-black"
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Postal Code</label>
                    <input 
                      type="text" 
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="w-full border-gray-300 px-4 py-3 border focus:ring-black focus:border-black"
                    />
                 </div>
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                 <input 
                   type="text" 
                   name="country"
                   value={formData.country}
                   onChange={handleInputChange}
                   className="w-full border-gray-300 px-4 py-3 border focus:ring-black focus:border-black"
                 />
              </div>
           </div>
        </div>

        {/* Summary */}
        <div className="lg:w-1/3">
           <div className="bg-gray-50 p-8">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6">
                 <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>${shipping.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                 </div>
                 <div className="border-t pt-4 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                 </div>
              </div>
              <Button onClick={handlePayment} disabled={loading} className="w-full" size="lg">
                 {loading ? 'Processing...' : 'Pay Now'}
              </Button>
           </div>
        </div>
      </div>
    </div>
  );
}
