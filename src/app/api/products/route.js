import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import { verifyToken } from '@/lib/auth';
import { cookies } from 'next/headers';
import User from '@/models/User';

export async function GET(req) {
  await dbConnect();
  const { searchParams } = new URL(req.url);
  
  const keyword = searchParams.get('keyword')
    ? {
        title: {
          $regex: searchParams.get('keyword'),
          $options: 'i',
        },
      }
    : {};

  const category = searchParams.get('category') ? { category: searchParams.get('category') } : {};
  const collection = searchParams.get('collection') ? { collection: searchParams.get('collection') } : {};

  // Price Filter
  let priceFilter = {};
  if (searchParams.get('minPrice') || searchParams.get('maxPrice')) {
    priceFilter.price = {};
    if (searchParams.get('minPrice')) priceFilter.price.$gte = Number(searchParams.get('minPrice'));
    if (searchParams.get('maxPrice')) priceFilter.price.$lte = Number(searchParams.get('maxPrice'));
  }

  const pageSize = Number(searchParams.get('pageSize')) || 12;
  const page = Number(searchParams.get('pageNumber')) || 1;
  const sort = searchParams.get('sort') || '-createdAt';

  const count = await Product.countDocuments({ ...keyword, ...category, ...collection, ...priceFilter });
  const products = await Product.find({ ...keyword, ...category, ...collection, ...priceFilter })
    .sort(sort)
    .limit(pageSize)
    .skip(pageSize * (page - 1));

  return NextResponse.json({ products, page, pages: Math.ceil(count / pageSize), count });
}

export async function POST(req) {
  try {
    await dbConnect();
    const cookieStore = cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if (!accessToken) {
      return NextResponse.json({ message: 'Not authenticated' }, { status: 401 });
    }

    const decoded = verifyToken(accessToken);
    if (!decoded) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    const user = await User.findById(decoded.id);
    if (!user || user.role !== 'admin') {
      return NextResponse.json({ message: 'Not authorized as admin' }, { status: 403 });
    }

    const body = await req.json();
    const product = await Product.create(body);

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'Server Error' }, { status: 500 });
  }
}
