import React, { useState } from 'react';
import AIProcessingScreen from '@components/mirror/AIProcessingScreen';

/**
 * Demo page for the AI processing screen
 * Shows the component with automatic progression through analysis steps
 */
export const AIProcessingDemo: React.FC = () => {
  const [isProcessing, setIsProcessing] = useState(true);
  const [completionMessage, setCompletionMessage] = useState('');

  const handleProcessingComplete = () => {
    console.log('AI processing complete - ready for recommendations');
    setCompletionMessage('Processing complete! Redirecting to recommendations...');

    // Simulate redirect after 2 seconds
    setTimeout(() => {
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <>
      <AIProcessingScreen
        onProcessingComplete={handleProcessingComplete}
        autoStart={isProcessing}
        theme="luxury"
      />

      {/* Optional completion toast */}
      {completionMessage && (
        <div
          style={{
            position: 'fixed',
            bottom: 40,
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#22c55e',
            color: '#1a1a18',
            padding: '12px 24px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: 600,
            animation: 'slideUp 0.4s ease-out',
          }}
        >
          {completionMessage}
        </div>
      )}
    </>
  );
};

export default AIProcessingDemo;
