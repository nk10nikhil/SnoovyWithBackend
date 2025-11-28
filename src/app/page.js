'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center bg-gray-100 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight"
          >
            Elevate Your Everyday
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl mb-8 font-light tracking-wide"
          >
            Discover our new collection of premium essentials designed for the modern lifestyle.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link href="/shop">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100 border-none">
                Shop Collection
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-24 px-6 container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif font-bold mb-4">Featured Collections</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Explore our carefully curated selections, featuring the finest materials and timeless designs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Minimalist Basics', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop', link: '/shop?collection=basics' },
            { title: 'Summer Edition', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop', link: '/shop?collection=summer' },
            { title: 'Accessories', image: 'https://images.unsplash.com/photo-1509319117193-518da7277289?q=80&w=1000&auto=format&fit=crop', link: '/shop?collection=accessories' },
          ].map((item, index) => (
            <Link href={item.link} key={index} className="group relative block overflow-hidden aspect-[3/4]">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-2xl font-serif font-bold mb-2">{item.title}</h3>
                <span className="text-sm font-medium uppercase tracking-wider border-b border-white pb-1 group-hover:border-transparent transition-all">
                  Shop Now
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Products (Placeholder for now, fetched later) */}
      <section className="py-24 px-6 bg-surface">
        <div className="container mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-serif font-bold mb-2">Trending Now</h2>
              <p className="text-gray-500">The most coveted pieces of the season.</p>
            </div>
            <Link href="/shop" className="hidden md:block text-sm font-medium border-b border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors">
              View All Products
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
             {/* Product Cards would map here. Using placeholders. */}
             {[1, 2, 3, 4].map((i) => (
               <div key={i} className="group">
                 <div className="relative aspect-[3/4] overflow-hidden bg-gray-200 mb-4">
                    {/* Placeholder image */}
                    <div className="w-full h-full bg-gray-300 animate-pulse" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                       <Button className="w-full" size="sm">Add to Cart</Button>
                    </div>
                 </div>
                 <h3 className="text-sm font-medium">Premium Cotton Tee</h3>
                 <p className="text-sm text-gray-500 mt-1">$45.00</p>
               </div>
             ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
             <Link href="/shop">
                <Button variant="outline">View All Products</Button>
             </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6 container mx-auto text-center">
        <h2 className="text-3xl font-serif font-bold mb-4">Join Our Community</h2>
        <p className="text-gray-500 max-w-md mx-auto mb-8">
          Subscribe to our newsletter for exclusive offers, early access to new collections, and style inspiration.
        </p>
        <form className="max-w-md mx-auto flex flex-col md:flex-row gap-4">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 focus:outline-none focus:border-black transition-colors"
          />
          <Button type="submit">Subscribe</Button>
        </form>
      </section>
    </div>
  );
}
