import React from 'react';
import RecommendationInterface from '@components/recommendation/RecommendationInterface';

/**
 * Demo page for the recommendation interface
 * The heart of the AI Smart Fashion Mirror product
 */
export const RecommendationDemo: React.FC = () => {
  const handleCompare = (outfitIds: string[]) => {
    console.log('Comparing outfits:', outfitIds);
  };

  const handleSaveLook = (outfitId: string) => {
    console.log('Saved outfit:', outfitId);
    alert(`Look saved! Outfit: ${outfitId}`);
  };

  const handleTryNext = () => {
    console.log('Trying next outfit...');
  };

  return (
    <RecommendationInterface
      userImage="https://images.unsplash.com/photo-1595777707802-41d339d4bda3?w=400&h=600&fit=crop"
      onCompare={handleCompare}
      onSaveLook={handleSaveLook}
      onTryNext={handleTryNext}
    />
  );
};

export default RecommendationDemo;
