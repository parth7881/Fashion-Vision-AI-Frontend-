import React, { useState, useEffect } from 'react';
import './ai-processing-screen.module.css';

export interface ProcessingStep {
  id: string;
  label: string;
  description: string;
  icon: string;
  duration: number; // milliseconds
}

export interface AIProcessingScreenProps {
  onProcessingComplete?: () => void;
  autoStart?: boolean;
  theme?: 'luxury' | 'tech';
}

const PROCESSING_STEPS: ProcessingStep[] = [
  {
    id: 'body-detection',
    label: 'Detecting Body Measurements',
    description: 'Analyzing height, width, and proportions',
    icon: '📏',
    duration: 2400,
  },
  {
    id: 'skin-tone',
    label: 'Detecting Skin Tone',
    description: 'Color matching for perfect palette',
    icon: '🎨',
    duration: 2000,
  },
  {
    id: 'inventory-match',
    label: 'Matching Clothing Inventory',
    description: 'Searching database for compatible items',
    icon: '👗',
    duration: 2200,
  },
  {
    id: 'recommendations',
    label: 'Generating Recommendations',
    description: 'Creating personalized outfit combinations',
    icon: '✨',
    duration: 2600,
  },
  {
    id: 'virtual-tryon',
    label: 'Preparing Virtual Try-On',
    description: 'Rendering 3D preview with perfect fit',
    icon: '🪞',
    duration: 2200,
  },
];

export const AIProcessingScreen: React.FC<AIProcessingScreenProps> = ({
  onProcessingComplete,
  autoStart = true,
  theme = 'luxury',
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isProcessing, setIsProcessing] = useState(autoStart);
  const [isComplete, setIsComplete] = useState(false);
  const [stepProgress, setStepProgress] = useState(0);
  const [overallProgress, setOverallProgress] = useState(0);

  const totalDuration = PROCESSING_STEPS.reduce((sum, step) => sum + step.duration, 0);
  const currentStep = PROCESSING_STEPS[currentStepIndex];

  useEffect(() => {
    if (!isProcessing || isComplete) return;

    const stepStartTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - stepStartTime;
      const stepProgress = Math.min((elapsed / currentStep.duration) * 100, 100);

      setStepProgress(stepProgress);

      // Calculate overall progress
      const completedSteps = PROCESSING_STEPS.slice(0, currentStepIndex).reduce(
        (sum, s) => sum + s.duration,
        0
      );
      const overall = ((completedSteps + elapsed) / totalDuration) * 100;
      setOverallProgress(Math.min(overall, 100));

      // Move to next step
      if (stepProgress >= 100) {
        if (currentStepIndex < PROCESSING_STEPS.length - 1) {
          setCurrentStepIndex(currentStepIndex + 1);
          setStepProgress(0);
        } else {
          clearInterval(interval);
          setIsComplete(true);
          setIsProcessing(false);
          setOverallProgress(100);

          if (onProcessingComplete) {
            setTimeout(onProcessingComplete, 1000);
          }
        }
      }
    }, 50);

    return () => clearInterval(interval);
  }, [isProcessing, currentStepIndex, isComplete, currentStep.duration, onProcessingComplete]);

  return (
    <div className={`ai-processing-container ${theme}`}>
      {/* Background gradient */}
      <div className="processing-bg-gradient"></div>

      {/* Main content */}
      <div className="processing-content">
        {/* Header */}
        <div className="processing-header">
          <div className="header-title-group">
            <h1 className="processing-title">
              {isComplete ? 'Processing Complete' : 'AI Fashion Analysis'}
            </h1>
            <p className="processing-subtitle">
              {isComplete
                ? 'Your personalized recommendations are ready'
                : 'Creating your perfect outfit recommendations'}
            </p>
          </div>
        </div>

        {/* Main visualization */}
        <div className="processing-visualization">
          {/* Central AI orb */}
          <div className={`ai-orb ${isProcessing ? 'active' : ''}`}>
            <div className="orb-core">
              <div className="orb-glow"></div>
              <div className="orb-pulse"></div>
            </div>

            {/* Orbiting particles */}
            <div className="orb-particles">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="particle" style={{ '--particle-index': i } as React.CSSProperties}>
                  <div className="particle-dot"></div>
                </div>
              ))}
            </div>

            {/* Data stream lines */}
            <div className="data-streams">
              {[0, 1, 2].map((i) => (
                <div key={i} className="stream-line" style={{ '--stream-index': i } as React.CSSProperties}></div>
              ))}
            </div>
          </div>

          {/* Current step indicator */}
          <div className="current-step-indicator">
            <div className="step-icon">{currentStep.icon}</div>
            <div className="step-info">
              <div className="step-label">{currentStep.label}</div>
              <div className="step-description">{currentStep.description}</div>
            </div>
          </div>
        </div>

        {/* Progress tracking */}
        <div className="progress-tracking">
          {/* Overall progress bar */}
          <div className="progress-section">
            <div className="progress-label">
              <span>Overall Progress</span>
              <span className="progress-percent">{Math.round(overallProgress)}%</span>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar-background"></div>
              <div
                className="progress-bar-fill"
                style={{ width: `${overallProgress}%` }}
              ></div>
              <div className="progress-bar-glow" style={{ width: `${overallProgress}%` }}></div>
            </div>
          </div>

          {/* Step progress bar */}
          <div className="step-progress-section">
            <div className="step-progress-label">
              <span>Step Progress</span>
              <span className="step-progress-percent">{Math.round(stepProgress)}%</span>
            </div>
            <div className="step-progress-container">
              <div className="step-progress-background"></div>
              <div
                className="step-progress-fill"
                style={{ width: `${stepProgress}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Steps timeline */}
        <div className="steps-timeline">
          {PROCESSING_STEPS.map((step, index) => (
            <div
              key={step.id}
              className={`timeline-step ${
                index < currentStepIndex ? 'completed' : index === currentStepIndex ? 'active' : 'pending'
              }`}
            >
              <div className="step-node">
                <div className="node-inner">{index < currentStepIndex ? '✓' : index + 1}</div>
              </div>
              <div className="step-content">
                <div className="step-title">{step.label}</div>
              </div>
              {index < PROCESSING_STEPS.length - 1 && (
                <div
                  className={`step-connector ${index < currentStepIndex ? 'completed' : ''}`}
                ></div>
              )}
            </div>
          ))}
        </div>

        {/* AI stats panel */}
        <div className="ai-stats-panel">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-icon">📊</div>
              <div className="stat-value">{currentStepIndex + 1}/5</div>
              <div className="stat-label">Steps Complete</div>
            </div>

            <div className="stat-item">
              <div className="stat-icon">⚡</div>
              <div className="stat-value">~{Math.round((totalDuration - (totalDuration * overallProgress) / 100) / 1000)}s</div>
              <div className="stat-label">Time Remaining</div>
            </div>

            <div className="stat-item">
              <div className="stat-icon">🎯</div>
              <div className="stat-value">{Math.round(overallProgress)}%</div>
              <div className="stat-label">Overall Progress</div>
            </div>

            <div className="stat-item">
              <div className="stat-icon">✨</div>
              <div className="stat-value">4K</div>
              <div className="stat-label">Analysis Quality</div>
            </div>
          </div>
        </div>

        {/* Completion message */}
        {isComplete && (
          <div className="completion-message">
            <div className="completion-checkmark">
              <div className="checkmark-circle"></div>
              <div className="checkmark-line"></div>
            </div>
            <h3>Analysis Complete!</h3>
            <p>Generating your personalized recommendations...</p>
          </div>
        )}
      </div>

      {/* Corner decorations */}
      <div className="corner-accent top-left"></div>
      <div className="corner-accent top-right"></div>
      <div className="corner-accent bottom-left"></div>
      <div className="corner-accent bottom-right"></div>
    </div>
  );
};

export default AIProcessingScreen;
