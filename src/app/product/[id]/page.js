import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import ProductClient from '@/components/product/ProductClient';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }) {
  await dbConnect();
  let product;
  try {
     product = await Product.findById(params.id);
  } catch (e) {
     return { title: 'Product Not Found' };
  }

  if (!product) {
    return { title: 'Product Not Found' };
  }

  return {
    title: `${product.title} | OWR`,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: product.images?.[0]?.url ? [product.images[0].url] : [],
    },
  };
}

export default async function ProductPage({ params }) {
  await dbConnect();
  let product;
  try {
    product = await Product.findById(params.id).lean();
  } catch (e) {
    notFound();
  }

  if (!product) {
    notFound();
  }
  
  // Serialize for Client Component
  const productJson = JSON.parse(JSON.stringify(product));

  return (
    <div className="container mx-auto px-6 py-12">
      <ProductClient product={productJson} />
    </div>
  );
}
