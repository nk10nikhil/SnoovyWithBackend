import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import Link from 'next/link';
import SortSelect from '@/components/shop/SortSelect';

export const metadata = {
  title: 'Shop | OWR',
  description: 'Browse our latest collections.',
};

export const dynamic = 'force-dynamic';

export default async function ShopPage({ searchParams }) {
  await dbConnect();
  
  const { category, collection, sort = '-createdAt', q } = searchParams;
  
  const query = {};
  if (category) query.category = category;
  if (collection) query.collection = collection;
  if (q) {
      query.$or = [
          { title: { $regex: q, $options: 'i' } },
          { description: { $regex: q, $options: 'i' } }
      ];
  }

  let products = await Product.find(query).sort(sort).lean();
  
  // Serialize
  products = products.map(p => ({
    ...p,
    _id: p._id.toString(),
    createdAt: p.createdAt?.toISOString(),
    updatedAt: p.updatedAt?.toISOString(),
  }));

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="flex justify-between items-baseline mb-8">
        <h1 className="text-4xl font-serif font-bold capitalize">
          {collection || category || (q ? `Search: ${q}` : 'All Products')}
        </h1>
        
        <SortSelect />
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-1/4 space-y-8 hidden md:block">
           <div>
              <h3 className="font-bold mb-4 uppercase text-sm tracking-wider">Categories</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                 <li><Link href="/shop" className="hover:text-black">All</Link></li>
                 <li><Link href="/shop?category=clothing" className="hover:text-black">Clothing</Link></li>
                 <li><Link href="/shop?category=accessories" className="hover:text-black">Accessories</Link></li>
                 <li><Link href="/shop?category=shoes" className="hover:text-black">Shoes</Link></li>
              </ul>
           </div>
           <div>
              <h3 className="font-bold mb-4 uppercase text-sm tracking-wider">Collections</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                 <li><Link href="/shop?collection=new-arrivals" className="hover:text-black">New Arrivals</Link></li>
                 <li><Link href="/shop?collection=basics" className="hover:text-black">Basics</Link></li>
                 <li><Link href="/shop?collection=summer" className="hover:text-black">Summer Edition</Link></li>
              </ul>
           </div>
        </aside>

        {/* Product Grid */}
        <main className="w-full md:w-3/4">
           {products.length === 0 ? (
             <div className="text-center py-24 text-gray-500">No products found.</div>
           ) : (
             <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                {products.map((product) => (
                  <Link href={`/product/${product._id}`} key={product._id} className="group">
                    <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
                       {product.images?.[0]?.url && (
                          <img 
                            src={product.images[0].url} 
                            alt={product.title} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                       )}
                    </div>
                    <h3 className="text-sm font-medium group-hover:text-gray-600 transition-colors">{product.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">${product.price}</p>
                  </Link>
                ))}
             </div>
           )}
        </main>
      </div>
    </div>
  );
}
