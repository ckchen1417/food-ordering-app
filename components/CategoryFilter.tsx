'use client';

import React from 'react';
import { Category } from '@/types';
import { CATEGORY_LABELS, CATEGORY_ICONS } from '@/types';

interface CategoryFilterProps {
  selectedCategory: Category | 'all';
  onSelectCategory: (category: Category | 'all') => void;
}

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  const categories: Array<Category | 'all'> = ['all', 'starter', 'main', 'side', 'beverage'];

  return (
    <div className="bg-white rounded-xl shadow-md p-4 mb-8">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Filter by Category</h2>
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`px-5 py-3 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${
              selectedCategory === category
                ? 'bg-primary-600 text-white shadow-md transform scale-105'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="text-xl">{CATEGORY_ICONS[category as Category] || '🍽️'}</span>
            <span>{CATEGORY_LABELS[category as Category] || category}</span>
          </button>
        ))}
      </div>
    </div>
  );
}