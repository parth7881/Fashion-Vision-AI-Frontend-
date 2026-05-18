import React, { useState } from 'react';
import CategorySelectionScreen from '@components/common/CategorySelectionScreen';

/**
 * Demo page for the luxury category selection screen
 * Shows the component in action with proper event handling
 */
export const CategorySelectionDemo: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleCategorySelect = (categoryId: string) => {
    console.log(`Category selected: ${categoryId}`);
    setSelectedCategory(categoryId);
    setShowSuccess(false);
  };

  const handleContinue = () => {
    if (selectedCategory) {
      console.log(`Proceeding with category: ${selectedCategory}`);
      setShowSuccess(true);
      // Navigate to next screen or trigger action
      setTimeout(() => {
        // Example: reset for demo
        setSelectedCategory(null);
        setShowSuccess(false);
      }, 2000);
    }
  };

  return (
    <>
      <CategorySelectionScreen
        onCategorySelect={handleCategorySelect}
        onContinue={handleContinue}
      />

      {/* Success Message (for demo purposes) */}
      {showSuccess && (
        <div
          style={{
            position: 'fixed',
            bottom: 40,
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#2a2a28',
            color: '#fafaf8',
            padding: '16px 32px',
            borderRadius: '8px',
            animation: 'slideUp 0.4s ease-out',
          }}
        >
          ✓ Moving to next step with {selectedCategory}
        </div>
      )}
    </>
  );
};

export default CategorySelectionDemo;
