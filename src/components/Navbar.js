'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ShoppingCart, User, Search, Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <Menu className="w-6 h-6" />
        </button>

        {/* Logo */}
        <Link href="/" className="text-2xl font-serif font-bold tracking-tighter">
          OWR
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/shop" className="text-sm font-medium hover:text-secondary transition-colors">SHOP</Link>
          <Link href="/shop?collection=new-arrivals" className="text-sm font-medium hover:text-secondary transition-colors">NEW ARRIVALS</Link>
          <Link href="/shop?collection=featured" className="text-sm font-medium hover:text-secondary transition-colors">COLLECTIONS</Link>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-6">
          <button className="hover:text-secondary transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <Link href="/cart" className="hover:text-secondary transition-colors relative">
            <ShoppingCart className="w-5 h-5" />
            {/* Cart Count Badge could go here */}
          </Link>
          <Link href="/signin" className="hover:text-secondary transition-colors">
            <User className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 left-0 h-full w-[80%] max-w-sm bg-white z-50 p-6 md:hidden shadow-xl"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-xl font-serif font-bold">Menu</span>
                <button onClick={() => setIsOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex flex-col space-y-6">
                <Link href="/" className="text-lg font-medium">Home</Link>
                <Link href="/shop" className="text-lg font-medium">Shop</Link>
                <Link href="/shop?collection=new-arrivals" className="text-lg font-medium">New Arrivals</Link>
                <Link href="/account" className="text-lg font-medium">Account</Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
