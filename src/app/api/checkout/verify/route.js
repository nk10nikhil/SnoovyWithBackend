import { NextResponse } from 'next/server';
import crypto from 'crypto';
import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import User from '@/models/User';
import { verifyToken } from '@/lib/auth';
import { cookies } from 'next/headers';
import { sendOrderConfirmation } from '@/lib/email';

export async function POST(req) {
  try {
    await dbConnect();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderData } = await req.json();

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    const isAuthentic = expectedSignature === razorpay_signature;

    if (isAuthentic) {
      // Get User ID
      const cookieStore = cookies();
      const accessToken = cookieStore.get('accessToken')?.value;
      let userId = null;
      let userEmail = null;

      if (accessToken) {
         const decoded = verifyToken(accessToken);
         userId = decoded?.id;
      }
      
      if (userId) {
          const user = await User.findById(userId);
          userEmail = user?.email;
      }

      // Create Order in DB
      const order = await Order.create({
        user: userId,
        orderItems: orderData.orderItems.map(item => ({
           name: item.name,
           qty: item.qty,
           image: item.image,
           price: item.price,
           product: item._id,
           variant: item.variant
        })),
        shippingAddress: orderData.shippingAddress,
        paymentResult: {
           id: razorpay_payment_id,
           status: 'paid',
           update_time: Date.now(),
           email_address: userEmail,
           razorpay_order_id,
           razorpay_payment_id,
           razorpay_signature
        },
        itemsPrice: orderData.itemsPrice,
        taxPrice: orderData.taxPrice,
        shippingPrice: orderData.shippingPrice,
        totalPrice: orderData.totalPrice,
        isPaid: true,
        paidAt: Date.now(),
        status: 'Processing'
      });
      
      // Send Email
      if (userEmail) {
          // Fire and forget or await? Await is safer to catch errors, but slower.
          // Since we are returning JSON, async execution is fine if deployed on serverless that supports background work.
          // For Vercel/Next.js lambda, best to await.
          await sendOrderConfirmation(order, userEmail);
      }

      return NextResponse.json({ message: "Payment verified", orderId: order._id }, { status: 200 });
    } else {
      return NextResponse.json({ message: "Invalid signature" }, { status: 400 });
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
