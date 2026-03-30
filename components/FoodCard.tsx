'use client';

import React from 'react';
import { FoodItem } from '@/types';
import { useCart } from '@/context/CartContext';

interface FoodCardProps {
  item: FoodItem;
}

export default function FoodCard({ item }: FoodCardProps) {
  const { addItem, items } = useCart();

  const isInCart = items.some((i) => i.id === item.id);
  const cartQuantity = items.find((i) => i.id === item.id)?.quantity || 0;

  const handleAddToCart = () => {
    addItem(item);
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 animate-fade-in">
      {/* Image/Icon Section */}
      <div className="relative h-48 bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center text-7xl">
        {item.image}
        
        {/* Popular Badge */}
        {item.popular && (
          <span className="absolute top-3 right-3 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
            Popular
          </span>
        )}
        
        {/* Vegetarian Badge */}
        {item.vegetarian && !item.popular && (
          <span className="absolute top-3 right-3 bg-accent-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
            Veg
          </span>
        )}
      </div>

      {/* Content Section */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 mb-2">{item.name}</h3>
        
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {item.description}
        </p>

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between mt-auto">
          <span className="text-xl font-bold text-primary-600">
            ${item.price.toFixed(2)}
          </span>
          
          {isInCart ? (
            <button
              onClick={handleAddToCart}
              className="bg-accent-500 hover:bg-accent-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
            >
              <span>Added</span>
              <span className="bg-white/20 px-2 py-0.5 rounded-full text-sm">
                {cartQuantity}
              </span>
            </button>
          ) : (
            <button
              onClick={handleAddToCart}
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
              </svg>
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}