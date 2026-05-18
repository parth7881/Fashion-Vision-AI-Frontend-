import React, { useState } from 'react';
import './category-selection-screen.module.css';

export interface Category {
  id: string;
  label: string;
  icon: string;
}

export interface CategorySelectionScreenProps {
  onCategorySelect: (categoryId: string) => void;
  onContinue?: () => void;
}

const CATEGORIES: Category[] = [
  { id: 'formal', label: 'Formal', icon: '👔' },
  { id: 'casual', label: 'Casual', icon: '👕' },
  { id: 'traditional', label: 'Traditional', icon: '🥻' },
  { id: 'western', label: 'Western', icon: '🤠' },
  { id: 'party-wear', label: 'Party Wear', icon: '✨' },
  { id: 'streetwear', label: 'Streetwear', icon: '🧢' },
  { id: 'sportswear', label: 'Sportswear', icon: '⚽' },
];

export const CategorySelectionScreen: React.FC<CategorySelectionScreenProps> = ({
  onCategorySelect,
  onContinue,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    onCategorySelect(categoryId);
  };

  return (
    <div className="category-selection-container">
      {/* Header */}
      <div className="category-header">
        <h1 className="category-title">Select Your Style</h1>
        <p className="category-subtitle">Choose a category to explore our curated collections</p>
      </div>

      {/* Categories Grid */}
      <div className="categories-grid">
        {CATEGORIES.map((category) => (
          <div
            key={category.id}
            className={`category-card ${selectedCategory === category.id ? 'selected' : ''}`}
            onClick={() => handleCategoryClick(category.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                handleCategoryClick(category.id);
              }
            }}
            aria-pressed={selectedCategory === category.id}
            aria-label={`Select ${category.label} category`}
          >
            {/* Animated Background */}
            <div className="category-bg"></div>

            {/* Icon */}
            <div className="category-icon">{category.icon}</div>

            {/* Label */}
            <h3 className="category-label">{category.label}</h3>

            {/* Selection Indicator */}
            <div className="selection-indicator">
              <div className="checkmark">✓</div>
            </div>
          </div>
        ))}
      </div>

      {/* Continue Button */}
      {selectedCategory && (
        <div className="continue-section">
          <button
            className="continue-button"
            onClick={onContinue}
            aria-label="Continue to next step"
          >
            Continue
            <span className="button-arrow">→</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default CategorySelectionScreen;
