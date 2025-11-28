import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Product from '@/models/Product';

export const dynamic = 'force-dynamic';

export async function GET() {
  await dbConnect();
  const collections = await Product.distinct('collection');
  return NextResponse.json(collections);
}
