'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import FoodCard from '@/components/FoodCard';
import CategoryFilter from '@/components/CategoryFilter';
import CartSidebar from '@/components/CartSidebar';
import { useCart } from '@/context/CartContext';
import { FOOD_ITEMS } from '@/data/foodData';
import { Category } from '@/types';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  const { getTotalItems, getTotalPrice } = useCart();

  const filteredItems = selectedCategory === 'all' 
    ? FOOD_ITEMS 
    : FOOD_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <span className="text-3xl">🍽️</span>
              <div>
                <h1 className="text-xl font-bold text-gray-800">FoodOrder</h1>
                <p className="text-xs text-gray-500">Delicious food delivered</p>
              </div>
            </Link>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
              </svg>
              Cart
              {getTotalItems() > 0 && (
                <span className="bg-accent-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-500 text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Order Your Favorite Food</h2>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Browse our delicious menu and order from the comfort of your home. Fresh ingredients, expertly prepared.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Category Filter */}
        <CategoryFilter 
          selectedCategory={selectedCategory} 
          onSelectCategory={setSelectedCategory} 
        />

        {/* Results Info */}
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-800">
            {selectedCategory === 'all' ? 'All Menu Items' : CATEGORY_LABELS[selectedCategory as Category]}
          </h3>
          <span className="text-sm text-gray-600">
            {filteredItems.length} items available
          </span>
        </div>

        {/* Food Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl shadow-md">
            <span className="text-6xl mb-4 block">🍽️</span>
            <p className="text-gray-500 text-lg">No items found in this category.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm opacity-75">© 2026 FoodOrder. All rights reserved.</p>
          <p className="text-xs opacity-50 mt-2">Made with ❤️ for food lovers</p>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
    </div>
  );
}

// Add CATEGORY_LABELS for the home page
const CATEGORY_LABELS: Record<string, string> = {
  starter: 'Starters',
  main: 'Main Courses',
  side: 'Side Dishes',
  beverage: 'Beverages',
};