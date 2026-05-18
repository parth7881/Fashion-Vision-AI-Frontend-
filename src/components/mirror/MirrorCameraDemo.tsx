import React, { useState } from 'react';
import MirrorCameraScreen from '@components/mirror/MirrorCameraScreen';

/**
 * Demo page for the futuristic AI smart mirror camera screen
 * Showcases the component with interactive state management
 */
export const MirrorCameraDemo: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);

  const handleCapturePhoto = (photoData: string) => {
    console.log('Photo captured:', photoData);
    setCapturedPhoto(photoData);

    // Simulate analysis
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 3000);
  };

  return (
    <MirrorCameraScreen
      onCapturePhoto={handleCapturePhoto}
      isAnalyzing={isAnalyzing}
      detectionData={{
        height: '5\'10"',
        skinTone: 'Medium',
        bodyType: 'Athletic',
        fitPreference: 'Relaxed Fit',
        confidence: 94,
      }}
    />
  );
};

export default MirrorCameraDemo;
